function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 103.171.122.216:10808",
        "SOCKS 110.39.13.162:1080",
        "SOCKS 16.171.3.4:1080",
        "SOCKS 69.174.54.125:16409",
        "SOCKS 82.97.246.229:1080",
        "SOCKS 47.80.14.154:1080",
        "SOCKS 47.250.177.202:104",
        "SOCKS 199.247.19.82:1080",
        "SOCKS 193.37.70.103:1080",
        "SOCKS 69.174.54.246:12876",
        "SOCKS 180.141.88.241:9009",
        "SOCKS 172.86.117.115:1081",
        "SOCKS 103.180.123.111:1080",
        "SOCKS 46.8.158.144:10800",
        "SOCKS 123.58.219.171:10808",
        "SOCKS 208.68.37.38:10000",
        "SOCKS 61.142.113.42:6666",
        "SOCKS 185.62.1.43:1080",
        "SOCKS 62.238.56.221:40001",
        "SOCKS 1.168.186.112:10808",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}