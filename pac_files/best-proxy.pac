function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 81.211.116.10:1080",
        "SOCKS 49.82.173.32:8989",
        "SOCKS 194.88.150.90:1080",
        "SOCKS 42.112.52.60:20001",
        "SOCKS 185.121.133.200:1080",
        "SOCKS 91.246.1.6:4431",
        "SOCKS 167.172.60.165:10000",
        "SOCKS 129.226.81.110:7890",
        "SOCKS 185.233.236.65:10808",
        "SOCKS 89.167.118.3:1080",
        "SOCKS 176.9.107.170:1083",
        "SOCKS 47.82.107.150:1011",
        "SOCKS 69.55.49.177:38182",
        "SOCKS 176.215.246.216:1080",
        "SOCKS 45.77.80.6:1080",
        "SOCKS 69.174.54.107:10134",
        "SOCKS 27.74.14.60:5001",
        "SOCKS 46.188.48.92:1080",
        "SOCKS 95.31.186.105:1080",
        "SOCKS 69.174.54.218:12355",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}