export interface PhotoItem {
  id: number;
  src: string;
  caption: string;
  date?: string;
  location?: string;
}

export const GALLERY_PHOTOS: PhotoItem[] = [
  {
    id: 1,
    src: "/assets/photo1.jpg.jpeg",
    caption: "Us din tum saree mein thi... aur pata nahi kyun, tumhe dekhte hi dil ko laga — aaj kuch zyada hi khoobsurat lag rahi hai meri darling ...❤️‍🩹✨"
    
  },
  {
    id: 2,
    src: "/assets/photo2.jpg.jpeg",
    caption: "Red dress mein toh tum aur bhi zyada pyaari lag rahi thi...🥹❤️ Bas dekhta hi rahun, aisa lagta tha ki meri nazar na lage...❤️‍🩹✨"
   
  },
  {
    id: 3,
    src: "/assets/photo3.jpg.jpeg",
    caption: "Kuch log bas khoobsurat dikhte hain… aur kuch log khoobsurati ka matlab hi ban jaate hain. ❤️✨"
    
  },
  {
    id: 4,
    src: "/assets/photo4.jpg.jpeg",
    caption: "**“Shab-e-Qadr ki raat, aur tum… ek alag hi noor tha tumhare chehre par. 🤍🌙✨ MashaAllah, meri nazar mein tum hamesha se itni hi khaas thi.",
    
  },
  {
    id: 5,
    src: "/assets/photo5.jpg.jpeg",
    caption: "Teri ye cuteness, dil aaj bhi wahi pe ruk jaata hai…🥹❤️ Kuttiii, tu jitni pyaari dikhti hai na, utni hi gehri meri yaadon mein basi hai."
    
  },
  {
    id: 6,
    src: "/assets/photo6.jpg.jpeg",
    caption: "Itni simple si smile… aur itni khoobsurat lag rahi ho, Kuttiii. ❤️✨Tujhe dekhke aaj bhi dil bolta hai—‘Meri darling, tu hamesha se itni hi khaas thi. 🥹"
   
  },
  {
    id: 7,
    src: "/assets/photo7.jpg.jpeg",
    caption: "My darling… bas itna hi bolunga, tum jitni pyaari dikhti ho, usse bhi zyada khoobsurat tumhara dil hai. ❤️✨"
    
  }
];