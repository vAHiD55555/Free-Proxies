function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 129.203.131.251:3129",
        "SOCKS 116.104.53.115:1116",
        "SOCKS 45.74.31.47:12066",
        "SOCKS 147.45.234.180:1080",
        "SOCKS 103.84.166.37:1080",
        "SOCKS 8.212.165.164:80",
        "SOCKS 198.46.170.48:443",
        "SOCKS 69.174.54.109:10402",
        "SOCKS 5.75.133.113:10811",
        "SOCKS 103.187.23.29:40000",
        "SOCKS 193.200.85.129:1080",
        "SOCKS 85.92.153.104:1080",
        "SOCKS 2.56.3.159:1080",
        "SOCKS 43.167.166.56:1080",
        "SOCKS 202.62.50.222:1080",
        "SOCKS 67.207.92.87:1088",
        "SOCKS 192.254.90.67:1080",
        "SOCKS 217.177.44.80:1080",
        "SOCKS 69.174.54.6:10087",
        "SOCKS 69.174.54.200:11980",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}