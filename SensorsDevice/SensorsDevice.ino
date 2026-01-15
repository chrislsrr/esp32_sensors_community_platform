#include <SPI.h>
#include <LoRa.h>
#include <Adafruit_BMP280.h>
#include <ArduinoJson.h>

#define GUID "af43526e-26d3-40e1-ab3b-e62467b5110f"

Adafruit_BMP280 bmp; // I2C

void setup() {
  // Initialiser la communication série
  Serial.begin(9600);
  while (!Serial);

  delay(1000);
  // Initialiser le module LoRa
  LoRa.setPins(18, 14, 26);

  if (!LoRa.begin(868E6)) {  // Changez la fréquence selon votre région
    Serial.println("Échec de l'initialisation du module LoRa.");
    while (1);
  }
  Serial.println("Module LoRa initialisé.");

  delay(1000);

  if (!bmp.begin(0x76)) {
    Serial.println(F("Could not find a valid BMP280 sensor, check wiring or "
                      "try a different address!"));
    while (1) delay(10);
  }

  delay(1000);
}

void loop() {
  // Créer un message
  float temperature = round(bmp.readTemperature());
  float altitude = round(bmp.readAltitude(1013.25));
  float pressure = round(bmp.readPressure());

  JsonDocument doc;

  doc["sensor_uuid"] = GUID;
  doc["battery"] = 85;

  JsonArray data = doc["data"].to<JsonArray>();

  JsonObject data_0 = data.add<JsonObject>();
  data_0["type"] = 0;
  data_0["sensor_model"] = "hw-611";
  data_0["value"] = pressure;

  JsonObject data_1 = data.add<JsonObject>();
  data_1["type"] = 1;
  data_1["sensor_model"] = "hw-611";
  data_1["value"] = temperature;

  JsonObject data_2 = data.add<JsonObject>();
  data_2["type"] = 2;
  data_2["sensor_model"] = "hw-611";
  data_2["value"] = altitude;

  String output;

  doc.shrinkToFit();  // optional

  serializeJson(doc, output);

  // Envoyer le message
  LoRa.beginPacket();
  LoRa.print(output);
  LoRa.endPacket();

  // Afficher le message envoyé sur le moniteur série
  Serial.print("Message envoyé : ");
  Serial.println(output);

  // Attendre 10 secondes avant d'envoyer le prochain message
  delay(10000);
}
