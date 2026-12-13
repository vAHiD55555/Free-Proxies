function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 35.203.6.96:1080",
        "SOCKS 222.210.194.120:8081",
        "SOCKS 104.238.100.115:45314",
        "SOCKS 216.107.139.132:1083",
        "SOCKS 72.56.106.48:1080",
        "SOCKS 42.114.62.143:60892",
        "SOCKS 69.174.54.49:17100",
        "SOCKS 120.204.84.132:7890",
        "SOCKS 47.74.46.81:1081",
        "SOCKS 69.87.200.101:20202",
        "SOCKS 144.76.165.249:9050",
        "SOCKS 47.251.74.38:7777",
        "SOCKS 45.4.136.106:10801",
        "SOCKS 119.28.233.187:1085",
        "SOCKS 174.138.165.213:32806",
        "SOCKS 92.60.91.130:1080",
        "SOCKS 160.22.200.60:69",
        "SOCKS 152.67.22.144:1080",
        "SOCKS 89.124.71.32:1080",
        "SOCKS 14.225.205.152:1082",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}