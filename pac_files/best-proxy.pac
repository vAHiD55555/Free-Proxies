function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 172.80.122.51:20209",
        "SOCKS 77.83.37.241:1080",
        "SOCKS 123.253.63.34:1273",
        "SOCKS 123.253.63.43:1249",
        "SOCKS 178.253.99.32:1080",
        "SOCKS 103.136.107.70:1080",
        "SOCKS 38.252.48.153:1080",
        "SOCKS 69.174.54.69:10000",
        "SOCKS 145.220.227.245:8118",
        "SOCKS 171.253.94.71:1040",
        "SOCKS 166.159.225.66:1080",
        "SOCKS 65.109.103.250:10808",
        "SOCKS 5.253.28.239:1089",
        "SOCKS 146.56.191.98:19422",
        "SOCKS 140.250.91.164:1081",
        "SOCKS 147.45.224.100:1080",
        "SOCKS 38.147.162.108:1083",
        "SOCKS 178.158.197.164:1080",
        "SOCKS 85.92.156.165:1080",
        "SOCKS 152.86.78.16:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}