#define HELTEC_POWER_BUTTON // must be before "#include <heltec_unofficial.h>"
#include <heltec_unofficial.h>
#include <ArduinoJson.h>
#include <WiFi.h>
#include <HTTPClient.h>

// Pause between transmited packets in seconds.
#define PAUSE 300

// Frequency in MHz. Keep the decimal point to designate float.
#define FREQUENCY 868.0 // for Europe

// LoRa bandwidth. Keep the decimal point to designate float.
// Allowed values are 7.8, 10.4, 15.6, 20.8, 31.25, 41.7, 62.5, 125.0, 250.0 and 500.0 kHz.
#define BANDWIDTH 125.0

// Number from 5 to 12. Higher means slower but higher "processor gain",
#define SPREADING_FACTOR 7

// Transmit power in dBm. 0 dBm = 1 mW, enough for tabletop-testing. This value can be
// set anywhere between -9 dBm (0.125 mW) to 22 dBm (158 mW). Note that the maximum ERP
// (which is what your antenna maximally radiates) on the EU ISM band is 25 mW, and that
// transmissting without an antenna can damage your hardware.
#define TRANSMIT_POWER 0

String rxdata;
volatile bool rxFlag = false;
long counter = 0;
uint64_t last_tx = 0;
uint64_t tx_time;
uint64_t minimum_pause;
WiFiClient client;
HTTPClient http;

void setup()
{
  heltec_setup();

  both.println("Radio init");

  WiFi.mode(WIFI_STA);
  WiFi.begin("iPhone de Boris", "boris1994");
  Serial.println("\nConnecting to WiFi Network ..");

  while (WiFi.status() != WL_CONNECTED)
  {
    Serial.print(".");
    delay(1000);
  }

  Serial.println("wifi connecté");

  RADIOLIB_OR_HALT(radio.begin());
  // Set the callback function for received packets
  radio.setDio1Action(rx);
  // Set radio parameters
  both.printf("Frequency: %.2f MHz\n", FREQUENCY);
  RADIOLIB_OR_HALT(radio.setFrequency(FREQUENCY));
  both.printf("Bandwidth: %.1f kHz\n", BANDWIDTH);
  RADIOLIB_OR_HALT(radio.setBandwidth(BANDWIDTH));
  both.printf("Spreading Factor: %i\n", SPREADING_FACTOR);
  RADIOLIB_OR_HALT(radio.setSpreadingFactor(SPREADING_FACTOR));
  both.printf("TX power: %i dBm\n", TRANSMIT_POWER);
  RADIOLIB_OR_HALT(radio.setOutputPower(TRANSMIT_POWER));
  // Start receiving
  RADIOLIB_OR_HALT(radio.startReceive(RADIOLIB_SX126X_RX_TIMEOUT_INF));
}

void loop()
{
  heltec_loop();

  bool tx_legal = millis() > last_tx + minimum_pause;
  // Transmit a packet every PAUSE seconds or when the button is pressed
  if ((PAUSE && tx_legal && millis() - last_tx > (PAUSE * 1000)) || button.isSingleClick())
  {
    // In case of button click, tell user to wait
    if (!tx_legal)
    {
      both.printf("Legal limit, wait %i sec.\n", (int)((minimum_pause - (millis() - last_tx)) / 1000) + 1);
      return;
    }
    both.printf("TX [%s] ", String(counter).c_str());
    radio.clearDio1Action();
    heltec_led(50); // 50% brightness is plenty for this LED
    tx_time = millis();
    RADIOLIB(radio.transmit(String(counter++).c_str()));
    tx_time = millis() - tx_time;
    heltec_led(0);
    if (_radiolib_status == RADIOLIB_ERR_NONE)
    {
      both.printf("OK (%i ms)\n", (int)tx_time);
    }
    else
    {
      both.printf("fail (%i)\n", _radiolib_status);
    }
    // Maximum 1% duty cycle
    minimum_pause = tx_time * 100;
    last_tx = millis();
    radio.setDio1Action(rx);
    RADIOLIB_OR_HALT(radio.startReceive(RADIOLIB_SX126X_RX_TIMEOUT_INF));
  }

  if (rxFlag)
  {
    rxFlag = false;
    radio.readData(rxdata);
    if (_radiolib_status == RADIOLIB_ERR_NONE)
    {
      const char *response = rxdata.c_str();
      both.printf("%s\n", response);

      DynamicJsonDocument doc(1024);
      String body;
      deserializeJson(doc, response);
      const char *sensor_uuid = doc["sensor_uuid"];
      both.printf("valeur de sensor_uuid : %s\n", sensor_uuid);
      String serverName = "https://backend.epitech-listenbourg.eu/api/v1/sensor/";
      serverName += sensor_uuid;
      doc.remove("sensor_uuid");
      serializeJson(doc, body);
      both.printf("%s\n", body.c_str());

      Serial.println(serverName);

      http.begin(serverName);
      http.addHeader("Content-Type", "application/json");
      int httpReponse = http.POST(body.c_str());

      http.end();

      Serial.println(httpReponse);
    }
  }
}

void rx()
{
  rxFlag = true;
}
