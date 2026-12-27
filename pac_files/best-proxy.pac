function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 91.246.1.6:4433",
        "SOCKS 83.69.80.63:8443:Russia",
        "SOCKS 43.157.200.223:40001",
        "SOCKS 65.109.218.174:8443",
        "SOCKS 47.242.155.74:12522",
        "SOCKS 194.182.163.117:1080",
        "SOCKS 107.150.41.226:18080",
        "SOCKS 118.179.27.153:1080",
        "SOCKS 109.235.65.224:1080",
        "SOCKS 84.21.166.105:1080",
        "SOCKS 62.220.49.246:1080",
        "SOCKS 62.169.152.56:1080",
        "SOCKS 45.11.3.163:1080",
        "SOCKS 102.17.44.102:1080",
        "SOCKS 47.74.46.81:3128",
        "SOCKS 43.157.63.235:1080",
        "SOCKS 217.60.26.5:10808",
        "SOCKS 114.96.218.231:3000",
        "SOCKS 158.220.103.23:1080",
        "SOCKS 82.22.2.187:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}