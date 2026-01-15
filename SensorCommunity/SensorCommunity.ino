#include <WiFi.h>
#include <HT_SSD1306Wire.h>
#include <HTTPClient.h>

#include "define.h"
#include "data_analysis.h"
#include "wifi_sender.h"

void setup()
{

  Serial.begin(9600);

  WifiSender wifi = WifiSender();

  factory_display.init();
  factory_display.flipScreenVertically();
  factory_display.setFont(ArialMT_Plain_10);
  for (int line = 1; line <= 49; line += 12)
  {
    factory_display.drawString(0, line, wifi.getIPLocol());
  }
  factory_display.display();

  DataAnalysis dataAnalysis = DataAnalysis();
  String output = dataAnalysis.sendDataAnalysisByWiFi();

  Serial.println(output);

  String serverName = SERVER_BASE_PATH;

  int httpResponseCode = wifi.SendMessage(serverName, output, "esp8266-1919191918151213564", 1);

  Serial.println(httpResponseCode);
}

void loop()
{
}