function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 3.88.46.135:1081",
        "SOCKS 139.84.216.83:10802",
        "SOCKS 202.44.106.73:1080",
        "SOCKS 5.79.148.131:1080",
        "SOCKS 31.129.107.119:443",
        "SOCKS 5.39.34.87:60000",
        "SOCKS 104.36.6.197:1080",
        "SOCKS 79.137.197.76:1080",
        "SOCKS 46.44.35.115:1080",
        "SOCKS 18.190.132.191:1080",
        "SOCKS 91.225.109.154:1080",
        "SOCKS 185.94.29.2:1080",
        "SOCKS 152.53.183.107:8081",
        "SOCKS 80.249.81.179:9050",
        "SOCKS 18.221.43.198:1080",
        "SOCKS 27.112.79.97:1080",
        "SOCKS 185.225.40.122:1080",
        "SOCKS 45.138.26.143:1080",
        "SOCKS 203.189.135.140:1080",
        "SOCKS 124.41.225.101:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}