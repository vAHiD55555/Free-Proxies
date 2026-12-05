function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 129.226.81.110:7890",
        "SOCKS 185.87.199.40:1080",
        "SOCKS 27.153.141.90:4216",
        "SOCKS 5.180.147.89:1080",
        "SOCKS 151.241.14.40:1080",
        "SOCKS 85.113.49.33:1080",
        "SOCKS 81.0.49.104:18500",
        "SOCKS 175.161.96.22:666",
        "SOCKS 78.17.53.56:8080",
        "SOCKS 47.89.159.212:5060",
        "SOCKS 27.124.5.86:1081",
        "SOCKS 42.115.12.80:20001",
        "SOCKS 110.235.247.248:1080",
        "SOCKS 147.45.224.100:1080",
        "SOCKS 188.68.57.86:9050",
        "SOCKS 47.90.167.27:3129",
        "SOCKS 5.175.174.8:1080",
        "SOCKS 202.181.24.102:10825",
        "SOCKS 116.38.109.180:1979",
        "SOCKS 140.143.164.213:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}