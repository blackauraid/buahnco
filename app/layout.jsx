import "./globals.css";
import Shell from "../components/Shell";
export const metadata={title:{default:"Buah&Co. | Good fruit. Better days.",template:"%s | Buah&Co."},description:"Discover fresh fruit boxes and personalized fruit subscriptions.",icons:{icon:"/assets/logo.jpg",apple:"/assets/logo.jpg"}};
export default function RootLayout({children}){return <html lang="en"><body><Shell>{children}</Shell></body></html>}
