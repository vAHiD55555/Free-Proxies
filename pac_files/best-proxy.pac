function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 43.130.91.112:1080",
        "SOCKS 93.127.133.109:1081",
        "SOCKS 178.104.243.218:7007",
        "SOCKS 82.21.200.144:1080",
        "SOCKS 16.5.163.105:10802",
        "SOCKS 103.182.22.247:9000",
        "SOCKS 154.70.226.49:1080",
        "SOCKS 37.211.157.218:1080",
        "SOCKS 145.220.227.132:1080",
        "SOCKS 223.72.125.40:2000",
        "SOCKS 221.205.170.232:10808",
        "SOCKS 45.77.108.57:1080",
        "SOCKS 103.112.139.98:1080",
        "SOCKS 104.222.245.109:20119",
        "SOCKS 170.81.70.121:1080",
        "SOCKS 193.233.84.214:1080",
        "SOCKS 218.95.39.55:59999",
        "SOCKS 188.127.247.6:1080",
        "SOCKS 45.127.34.193:1081",
        "SOCKS 89.169.34.105:8443",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}