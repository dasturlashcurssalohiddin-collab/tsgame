import SwiftUI
import WebKit

// Mac'ingizning IP manzilini yozing
let server = URL(string: "http://192.168.1.10:8080")!

@main struct RPGApp: App {
    var body: some Scene { WindowGroup { GameView().ignoresSafeArea() } }
}

final class Store: NSObject, WKScriptMessageHandler {
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        UserDefaults.standard.set(m.body as? String, forKey: "rpg")
    }
}

func makeGame() -> WKWebView {
    let config = WKWebViewConfiguration()
    let user = config.userContentController
    user.add(Store(), name: "save")
    if let s = UserDefaults.standard.string(forKey: "rpg"),
       let d = try? JSONEncoder().encode(s), let js = String(data: d, encoding: .utf8) {
        user.addUserScript(WKUserScript(source: "window.SAVE=\(js)", injectionTime: .atDocumentStart, forMainFrameOnly: true))
    }
    let web = WKWebView(frame: .zero, configuration: config)
    var check = URLRequest(url: server)
    check.timeoutInterval = 3
    check.cachePolicy = .reloadIgnoringLocalCacheData
    URLSession.shared.dataTask(with: check) { _, r, _ in
        DispatchQueue.main.async {
            if (r as? HTTPURLResponse)?.statusCode == 200 {
                web.load(check)            // onlayn: eng yangi versiya
            } else if let f = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "www") {
                web.loadFileURL(f, allowingReadAccessTo: f.deletingLastPathComponent())
            }
        }
    }.resume()
    return web
}

#if os(macOS)
struct GameView: NSViewRepresentable {
    func makeNSView(context: Context) -> WKWebView { makeGame() }
    func updateNSView(_ v: WKWebView, context: Context) {}
}
#else
struct GameView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView { makeGame() }
    func updateUIView(_ v: WKWebView, context: Context) {}
}
#endif
