function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 188.243.127.6:1080",
        "SOCKS 186.246.14.205:9050",
        "SOCKS 120.133.82.62:44037",
        "SOCKS 171.228.123.232:40001",
        "SOCKS 124.65.117.38:7302",
        "SOCKS 69.174.54.109:11344",
        "SOCKS 145.220.227.164:4145",
        "SOCKS 191.223.220.23:1080",
        "SOCKS 43.204.117.249:8888",
        "SOCKS 202.62.55.154:1080",
        "SOCKS 85.193.90.217:10808",
        "SOCKS 42.115.72.47:1092",
        "SOCKS 113.22.101.13:1080",
        "SOCKS 98.175.31.222:4145",
        "SOCKS 115.217.210.79:1080",
        "SOCKS 104.222.239.121:20075",
        "SOCKS 80.211.131.230:9050",
        "SOCKS 202.10.36.36:1080",
        "SOCKS 8.220.141.8:80",
        "SOCKS 31.58.78.147:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}