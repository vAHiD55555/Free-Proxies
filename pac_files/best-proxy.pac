function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 8.130.71.75:1080",
        "SOCKS 111.206.4.163:18888",
        "SOCKS 104.222.242.132:20990",
        "SOCKS 47.76.144.139:4006",
        "SOCKS 89.169.36.146:1080",
        "SOCKS 218.95.39.104:59999",
        "SOCKS 154.222.24.161:1080",
        "SOCKS 123.117.77.195:9050",
        "SOCKS 135.181.203.208:80",
        "SOCKS 49.87.152.85:8989",
        "SOCKS 152.70.156.142:1080",
        "SOCKS 202.62.50.52:1080",
        "SOCKS 47.251.166.203:1080",
        "SOCKS 208.68.37.38:10000",
        "SOCKS 46.8.180.41:1081",
        "SOCKS 45.194.33.12:30002",
        "SOCKS 221.176.85.231:1080",
        "SOCKS 185.121.133.133:1080",
        "SOCKS 24.94.78.164:1080",
        "SOCKS 51.250.120.32:9050",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}