function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 49.87.220.47:8989",
        "SOCKS 118.69.134.153:20000",
        "SOCKS 175.161.96.22:666",
        "SOCKS 82.21.200.154:1080",
        "SOCKS 185.193.26.120:9050",
        "SOCKS 208.68.37.38:10000",
        "SOCKS 103.157.78.22:8199",
        "SOCKS 54.95.120.6:1080",
        "SOCKS 103.75.197.9:1080",
        "SOCKS 217.175.42.120:1080",
        "SOCKS 35.209.163.161:40000",
        "SOCKS 213.238.180.143:8443",
        "SOCKS 47.238.111.246:7777",
        "SOCKS 91.216.68.8:1080",
        "SOCKS 202.62.60.80:1080",
        "SOCKS 95.154.64.140:2081",
        "SOCKS 64.83.19.216:10808",
        "SOCKS 212.87.198.112:1080",
        "SOCKS 90.150.52.50:1080",
        "SOCKS 141.11.109.125:9050",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}