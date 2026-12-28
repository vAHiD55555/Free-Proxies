function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 190.89.104.76:5432:Brazil",
        "SOCKS 171.253.93.203:1083",
        "SOCKS 23.91.97.21:1080",
        "SOCKS 42.114.62.28:20001",
        "SOCKS 123.253.63.243:1269",
        "SOCKS 212.48.150.38:1080",
        "SOCKS 212.3.127.242:10801",
        "SOCKS 174.138.162.37:36119",
        "SOCKS 31.130.59.142:1080",
        "SOCKS 216.68.128.121:4145:United States",
        "SOCKS 89.189.84.62:9090",
        "SOCKS 2.50.190.117:10800",
        "SOCKS 193.176.244.151:1011",
        "SOCKS 158.173.216.46:1080",
        "SOCKS 43.204.117.249:8888",
        "SOCKS 147.45.60.246:1082",
        "SOCKS 64.188.57.241:1080",
        "SOCKS 82.139.234.160:1010",
        "SOCKS 80.64.171.12:1080",
        "SOCKS 171.235.41.148:5000",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}