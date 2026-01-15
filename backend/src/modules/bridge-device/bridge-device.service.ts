import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { BRIDGEDEVICE_REPOSITORY } from '../../core/constants';
import { BridgeDevice } from './bridge-device.entity';
import { CreateBridgeDeviceDto } from '../../core/dto/bridgeDevice/createBridgeDevice.dto';
import { User } from '../user/user.entity';
import { EditBridgeDeviceDto } from '../../core/dto/bridgeDevice/editBridgeDevice.dto';
import { FilterDto } from '../../core/dto/filter.dto';
import { FindOptions, WhereOptions } from 'sequelize';

@Injectable()
export class BridgeDeviceService {
  constructor(
    @Inject(BRIDGEDEVICE_REPOSITORY)
    private readonly bridgeDeviceRepository: typeof BridgeDevice,
  ) {}

  /**
   * Creates a new bridge device in the database.
   *
   * This method checks if a bridge device with the given functional name already exists.
   * If not, it creates a new bridge device and associates it with the given user.
   *
   * @param {CreateBridgeDeviceDto} value - Data Transfer Object containing bridge device details.
   * @param {User} user - The user creating the bridge device.
   * @throws {BadRequestException} If a bridge with the same name already exists.
   * @returns {Promise<BridgeDevice>} - The created bridge device.
   */
  public async createBridgeDevice(
    value: CreateBridgeDeviceDto,
    user: User,
  ): Promise<BridgeDevice> {
    const existingBridge: BridgeDevice =
      await this.bridgeDeviceRepository.findOne({
        where: { functionalName: value.functionalName },
      });

    if (existingBridge) {
      throw new BadRequestException(
        `Bridge with name ${value.functionalName} already exists.`,
      );
    }

    const newBridge = { userId: user.id, ...value };
    return this.bridgeDeviceRepository.create(newBridge);
  }

  /**
   * Edits the details of an existing bridge device.
   *
   * This method updates a bridge device's information based on the provided new values and checks that
   * the user has permission to edit the bridge device.
   *
   * @param {EditBridgeDeviceDto} newValue - The new values to update in the bridge device.
   * @param {string} uuid - The UUID of the bridge device to be edited.
   * @param {User} user - The user requesting the edit.
   * @throws {NotFoundException} If no bridge device is found with the given UUID.
   * @throws {BadRequestException} If a bridge device with the same functional name already exists.
   * @throws {UnauthorizedException} If the user does not have permission to edit the bridge device.
   * @returns {Promise<BridgeDevice>} - The updated bridge device.
   */
  public async editBridgeDevice(
    newValue: EditBridgeDeviceDto,
    uuid: string,
    user: User,
  ): Promise<BridgeDevice> {
    const bridge: BridgeDevice = await this.bridgeDeviceRepository.findOne({
      where: { id: uuid },
    });

    if (!bridge) {
      throw new NotFoundException(`No bridge device found with ID: ${uuid}`);
    }

    if (newValue.functionalName) {
      const existingBridge = await this.bridgeDeviceRepository.findOne({
        where: { functionalName: newValue.functionalName },
      });

      if (existingBridge && existingBridge.id !== bridge.id) {
        throw new BadRequestException(
          `Bridge device already exists with name "${newValue.functionalName}".`,
        );
      }
    }

    if (bridge.userId !== user.id) {
      throw new UnauthorizedException(
        'Bridge device is not associated with this user.',
      );
    }

    // Update the bridge device with the new values
    bridge.functionalName = newValue.functionalName ?? bridge.functionalName;
    bridge.latitude = newValue.latitude ?? bridge.latitude;
    bridge.longitude = newValue.longitude ?? bridge.longitude;

    return bridge.save();
  }

  /**
   * Retrieves a list of bridge devices based on the provided filters.
   *
   * This method retrieves bridge devices that match the given filters. If no filters are provided,
   * it returns all bridge devices.
   *
   * @param {FilterDto} filters - The filters to apply to the query.
   * @throws {NotFoundException} If no bridge devices are found.
   * @returns {Promise<BridgeDevice[]>} - A list of bridge devices matching the filters.
   */
  public async getBridgeDeviceWithFilter(
    filters: FilterDto,
  ): Promise<BridgeDevice[]> {
    let request: FindOptions<BridgeDevice> = null;

    if (filters.user) {
      request = this.queryBuilder(filters);
    }

    const bridgeDevices = await this.bridgeDeviceRepository.findAll(request);

    if (bridgeDevices.length === 0) {
      throw new NotFoundException('No bridge devices found.');
    }

    return bridgeDevices;
  }

  /**
   * Retrieves a bridge device by its UUID.
   *
   * This method finds a bridge device based on its UUID. If the bridge device is not found,
   * a `NotFoundException` is thrown.
   *
   * @param {string} uuid - The UUID of the bridge device.
   * @throws {NotFoundException} If no bridge device is found with the given UUID.
   * @returns {Promise<BridgeDevice>} - The bridge device, if found.
   */
  public async getBridgeDeviceByUuid(uuid: string): Promise<BridgeDevice> {
    const bridgeDevice = await this.bridgeDeviceRepository.findOne({
      where: { id: uuid },
    });

    if (!bridgeDevice) {
      throw new NotFoundException(`No bridge device found with ID: ${uuid}`);
    }

    return bridgeDevice;
  }

  /**
   * Deletes a bridge device by its UUID.
   *
   * This method removes a bridge device from the database based on its UUID. It also checks that
   * the user has permission to delete the bridge device.
   *
   * @param {string} uuid - The UUID of the bridge device to be deleted.
   * @param {User} user - The user requesting the deletion.
   * @throws {NotFoundException} If no bridge device is found with the given UUID.
   * @throws {UnauthorizedException} If the user does not have permission to delete the bridge device.
   * @returns {Promise<void>} - A promise that resolves when the bridge device is successfully deleted.
   */
  public async deleteBridgeDevice(uuid: string, user: User): Promise<void> {
    const bridgeDevice = await this.bridgeDeviceRepository.findOne({
      where: { id: uuid },
    });

    if (!bridgeDevice) {
      throw new NotFoundException('No bridge device found with this UUID.');
    }

    if (bridgeDevice.userId !== user.id) {
      throw new UnauthorizedException(
        'User does not have permission to delete this bridge device.',
      );
    }

    await bridgeDevice.destroy();
  }

  /**
   * Builds a query to retrieve bridge devices based on the provided filters.
   *
   * This method constructs a Sequelize query with where conditions that match the provided filters.
   * The filter is typically used to get devices for a specific user.
   *
   * @param {FilterDto} filters - The filters to apply to the query.
   * @returns {FindOptions<BridgeDevice>} - The query with applied filters.
   */
  private queryBuilder(filters: FilterDto): FindOptions<BridgeDevice> {
    const request: FindOptions<BridgeDevice> = { where: null };
    const searchFilter: WhereOptions<BridgeDevice> = {};

    if (filters.user) {
      searchFilter.userId = filters.user;
    }
    request.where = searchFilter;
    return request;
  }
}
