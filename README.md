# Les routes pour le Backend

## User

### Create User

```
POST /auth/register/
{ 
    "username": "",
    "email": "",
    "password": "",
}
response: 201
true
```

### Connect User 

```
POST /auth/login/
{ 
    "email": "",
    "password": "",
}
response: 201
{ 
    "token: "",
}
```

## Sensors Devices

### Create sensorsDevice
```
POST /sensors-device/
body:
{
    "name": "",
    "longitude": "",
    "latitude": "",
}
response: 201
{
    "id": "",
    "name": "",
    "longitude": "",
    "latitude": "",
    "createdBy": "",
    "create": "",
    "update": "",
}
```
### Update sensorsDevice
```
PUT /sensors-device/:id
body:
{
    "name": "",
    "longitude": "",
    "latitude": "",
    "id_bridge": "",
}
response: 200
{
    "id": "",
    "name": "",
    "longitude": "",
    "latitude": "",
    "id_bridge": "",
}
```

## Bridge Devices

### Create Bridge Device
```
POST /bridge-device/
body:
{
    "name": "",
    "longitude": "",
    "latitude": "",
}
response: 201
{
    "id": "",
    "name": "",
    "longitude": "",
    "latitude": "",
    "createdBy": "",
    "create": "",
    "update": "",
}
```

### Update Bridge Device
```
PUT /bridge-device/
body:
{
    "name": "",
    "longitude": "",
    "latitude": "",
}
response: 200
{
    "id": "",
    "name": "",
    "longitude": "",
    "latitude": "",
    "createdBy": "",
    "create": "",
    "update": "",
}
```

## Sensors

### Send data sensor

```
POST /sensors/:id
body: 
{
    "data": 
    [
        {
            "type": "",
            "sensor_reference": "",
            "value": ""
        },
        {
            "type": "",
            "sensor_reference": "",
            "value": ""
        }
    ],
    "battery": int,

}
```