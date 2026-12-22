function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 124.41.240.190:1080",
        "SOCKS 101.36.104.239:10808",
        "SOCKS 67.205.161.254:9050",
        "SOCKS 118.71.88.86:1080",
        "SOCKS 79.105.87.16:1080",
        "SOCKS 188.166.104.152:49981",
        "SOCKS 91.211.115.85:1083",
        "SOCKS 46.175.122.206:1080",
        "SOCKS 27.76.217.44:5000",
        "SOCKS 163.53.204.178:5678:India",
        "SOCKS 87.107.68.231:1081",
        "SOCKS 168.110.58.62:5678",
        "SOCKS 5.128.189.112:10808",
        "SOCKS 125.25.57.57:4153:Thailand",
        "SOCKS 210.77.27.138:7890",
        "SOCKS 191.6.118.255:1080",
        "SOCKS 140.82.16.82:1080",
        "SOCKS 101.36.104.46:10808",
        "SOCKS 69.87.202.5:20027",
        "SOCKS 185.147.72.168:1081",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}