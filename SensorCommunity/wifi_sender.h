#define __WIFI_SENDER_H__
#include <Arduino.h>
#include <WiFi.h>
#include <HTTPClient.h>
#include "define.h"

class WifiSender
{
  public:
    WifiSender();
    int SendMessage(String destination, String json);
    String getIPLocol();
};
