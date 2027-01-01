function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 150.241.71.36:1080",
        "SOCKS 185.248.138.203:1080",
        "SOCKS 104.222.242.131:20112",
        "SOCKS 45.140.42.201:1080",
        "SOCKS 154.62.226.187:9051",
        "SOCKS 78.17.98.71:10808",
        "SOCKS 115.79.236.172:5002",
        "SOCKS 42.112.222.228:1080",
        "SOCKS 23.95.91.240:49158",
        "SOCKS 218.77.50.79:6666",
        "SOCKS 91.107.177.167:9080",
        "SOCKS 89.213.118.234:9050",
        "SOCKS 223.167.41.69:1314",
        "SOCKS 45.198.20.28:1080",
        "SOCKS 47.121.183.107:6379",
        "SOCKS 69.174.54.42:15886",
        "SOCKS 125.24.156.113:7080",
        "SOCKS 139.28.221.239:1080",
        "SOCKS 79.76.59.115:1080",
        "SOCKS 161.97.140.69:9060",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}