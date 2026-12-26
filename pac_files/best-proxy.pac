function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 104.223.5.83:10809",
        "SOCKS 78.17.19.244:10808",
        "SOCKS 65.1.144.224:1080",
        "SOCKS 38.58.176.27:10808",
        "SOCKS 193.168.198.240:1080",
        "SOCKS 91.151.95.231:1080",
        "SOCKS 82.29.155.117:1080",
        "SOCKS 89.31.189.39:1080",
        "SOCKS 177.253.216.26:1080",
        "SOCKS 103.42.30.134:1080",
        "SOCKS 46.8.31.104:1080",
        "SOCKS 222.129.32.188:57114",
        "SOCKS 180.125.38.174:8989",
        "SOCKS 39.104.27.89:3129",
        "SOCKS 113.249.224.24:1083",
        "SOCKS 166.1.90.109:1080",
        "SOCKS 103.182.22.174:9000",
        "SOCKS 69.87.200.104:20188",
        "SOCKS 186.150.78.87:1080",
        "SOCKS 47.238.60.156:8080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}