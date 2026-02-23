PocketLyrics 
Your Worship Command Center, In Your Pocket.

PocketLyrics is a mobile-first worship projection solution designed for solo operators, small churches, and independent streamers. It replaces expensive, bulky desktop hardware by turning your smartphone into a high-speed local media server that "beams" lyrics and Bible verses directly to OBS or vMix via a local network.
- The Vision
In many small ministries, the person leading worship is often the same person handling the tech. PocketLyrics was born out of a need for a professional, "VideoPsalm-style" tool that doesn't tie you to a laptop. It empowers you to manage the entire digital broadcast from your pocket.

- Core Features
  
* Real-Time Local Transmission
1. Local Web Server: Generates a unique local IP link to paste into an OBS Browser Source.
2. Zero-Latency Sync: Uses WebSockets to ensure that what you tap on your phone appears instantly on the stream.
3. Internet Independent: Works entirely over your local Wi-Fi or wired USB connection—the show goes on even if the internet drops.

* Smart Bible & Lyric Engine
1. Offline-First: Comes with the KJV Bible pre-installed. Download versions like NIV or AMP for permanent offline access.
2. Dynamic Search: Search for song lyrics online on-the-fly and save them to your local library.
3. Custom Editor: Paste custom text (like announcements from WhatsApp), edit them, and project them instantly.

* Professional Live Control
1. Service Builder: Pre-plan your service by creating a draggable "Service Order."
2. "The Flow" Control: Tap through lyrics line-by-line with high-contrast, thumb-friendly targets.
3. Pro Typography: Full control over Bold, Italics, Uppercase, and 9-point screen alignment (including Lower-Thirds).
4. The "Clear" Button: One-tap emergency button to instantly hide text from the broadcast.

* Tech Stack
1. Framework: React Native / Expo (Cross-platform iOS & Android)
2. Language: TypeScript
3. State Management: React Context / Redux
4. Local Storage: SQLite / MMKV (for offline Bibles and Lyrics)
5. Real-time Comms: Socket.io / WebSockets
