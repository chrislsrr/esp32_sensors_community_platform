#include "wifi_sender.h"

WifiSender::WifiSender()
{
  Serial.begin(9600);
  while (!Serial)
    ;
 
  WiFi.mode(WIFI_STA);
  WiFi.begin(SSID, PASSWORD);
  Serial.println("\nConnecting to WiFi Network ..");

  while(WiFi.status() != WL_CONNECTED){
      Serial.print(".");
      delay(1000);
  }
  Serial.println("");
}

int WifiSender::SendMessage(String destination, String json, String X-Sensor, int X-Pin)
{
  WiFiClient client;
  HTTPClient http;

  Serial.println(destination);

  http.begin(destination);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("X-Sensor", X-Sensor);
  http.addHeader("X-Pin", X-Pin);
  int result = http.POST(json);

  http.end();

  return result;
}

String WifiSender::getIPLocol()
{
  return WiFi.localIP().toString();
}