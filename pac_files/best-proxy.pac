function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS <?xml version="1.0" encoding="utf-8"?>",
        "SOCKS </head>",
        "SOCKS <p>Details: cache-bur-kbur8200145-BUR 1798217736 1089658883</p>",
        "SOCKS <title>503 Backend.max_conn reached</title>",
        "SOCKS <p>Backend.max_conn reached</p>",
        "SOCKS "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">",
        "SOCKS <h1>Error 503 Backend.max_conn reached</h1>",
        "SOCKS <body>",
        "SOCKS <head>",
        "SOCKS <title>503 Backend.max_conn reached</title>",
        "SOCKS <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"",
        "SOCKS <p>Varnish cache server</p>",
        "SOCKS <html>",
        "SOCKS <?xml version="1.0" encoding="utf-8"?>",
        "SOCKS </head>",
        "SOCKS <hr>",
        "SOCKS <h3>Error 54113</h3>",
        "SOCKS <h1>Error 503 Backend.max_conn reached</h1>",
        "SOCKS <h3>Error 54113</h3>",
        "SOCKS "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}