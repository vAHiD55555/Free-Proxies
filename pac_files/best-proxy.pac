function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 35.212.147.127:1080",
        "SOCKS 8.221.138.111:8443",
        "SOCKS 223.165.10.13:1080",
        "SOCKS 123.253.63.155:1329",
        "SOCKS 171.96.87.98:1080",
        "SOCKS 116.100.242.203:1080",
        "SOCKS 91.237.237.201:1080:Czech Republic",
        "SOCKS 192.111.135.18:18301:United States",
        "SOCKS 181.78.74.210:1080:Colombia",
        "SOCKS 113.120.111.85:1081",
        "SOCKS 103.42.30.134:1080",
        "SOCKS 47.251.87.199:1081",
        "SOCKS 178.178.2.255:1080",
        "SOCKS 168.119.211.243:9050",
        "SOCKS 31.129.107.119:443",
        "SOCKS 78.37.113.29:5555",
        "SOCKS 103.161.104.105:1080",
        "SOCKS 62.210.91.185:1080",
        "SOCKS 23.177.184.245:1080",
        "SOCKS 80.87.196.100:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}