import Link from "next/link";

export default function Footer() {
  return (
    <footer className="apple-footer">
      <div className="apple-footer-content">
        <div className="apple-footer-links-grid">
          <div className="apple-footer-column">
            <h4>Shop and Learn</h4>
            <ul>
              <li><Link href="/store">Store</Link></li>
              <li><Link href="/mac">Mac</Link></li>
              <li><Link href="/ipad">iPad</Link></li>
              <li><Link href="/iphone">iPhone</Link></li>
              <li><Link href="/watch">Watch</Link></li>
              <li><Link href="/vision">Vision</Link></li>
              <li><Link href="/airpods">AirPods</Link></li>
              <li><Link href="/tv-home">TV & Home</Link></li>
              <li><Link href="/accessories">Accessories</Link></li>
            </ul>
            <h4>Apple Wallet</h4>
            <ul>
              <li><Link href="#">Wallet</Link></li>
              <li><Link href="#">Apple Card</Link></li>
              <li><Link href="#">Apple Pay</Link></li>
              <li><Link href="#">Apple Cash</Link></li>
            </ul>
          </div>
          <div className="apple-footer-column">
            <h4>Account</h4>
            <ul>
              <li><Link href="#">Manage Your Apple Account</Link></li>
              <li><Link href="#">Apple Store Account</Link></li>
              <li><Link href="#">iCloud.com</Link></li>
            </ul>
            <h4>Entertainment</h4>
            <ul>
              <li><Link href="/entertainment">Apple One</Link></li>
              <li><Link href="/entertainment">Apple TV+</Link></li>
              <li><Link href="/entertainment">Apple Music</Link></li>
              <li><Link href="/entertainment">Apple Arcade</Link></li>
              <li><Link href="/entertainment">Apple Fitness+</Link></li>
              <li><Link href="/entertainment">Apple News+</Link></li>
              <li><Link href="/entertainment">Apple Podcasts</Link></li>
              <li><Link href="/entertainment">Apple Books</Link></li>
              <li><Link href="/entertainment">App Store</Link></li>
            </ul>
          </div>
          <div className="apple-footer-column">
            <h4>Apple Store</h4>
            <ul>
              <li><Link href="#">Find a Store</Link></li>
              <li><Link href="#">Genius Bar</Link></li>
              <li><Link href="#">Today at Apple</Link></li>
              <li><Link href="#">Group Reservations</Link></li>
              <li><Link href="#">Apple Camp</Link></li>
              <li><Link href="#">Apple Store App</Link></li>
              <li><Link href="#">Certified Refurbished</Link></li>
              <li><Link href="#">Apple Trade In</Link></li>
              <li><Link href="#">Financing</Link></li>
              <li><Link href="#">Carrier Deals at Apple</Link></li>
              <li><Link href="#">Order Status</Link></li>
              <li><Link href="#">Shopping Help</Link></li>
            </ul>
          </div>
          <div className="apple-footer-column">
            <h4>For Business</h4>
            <ul>
              <li><Link href="#">Apple and Business</Link></li>
              <li><Link href="#">Shop for Business</Link></li>
            </ul>
            <h4>For Education</h4>
            <ul>
              <li><Link href="#">Apple and Education</Link></li>
              <li><Link href="#">Shop for K-12</Link></li>
              <li><Link href="#">Shop for College</Link></li>
            </ul>
            <h4>For Healthcare</h4>
            <ul>
              <li><Link href="#">Apple and Healthcare</Link></li>
            </ul>
            <h4>For Government</h4>
            <ul>
              <li><Link href="#">Apple and Government</Link></li>
              <li><Link href="#">Shop for Veterans and Military</Link></li>
              <li><Link href="#">Shop for State and Local Employees</Link></li>
              <li><Link href="#">Shop for Federal Employees</Link></li>
            </ul>
          </div>
          <div className="apple-footer-column">
            <h4>Apple Values</h4>
            <ul>
              <li><Link href="#">Accessibility</Link></li>
              <li><Link href="#">Education</Link></li>
              <li><Link href="#">Environment</Link></li>
              <li><Link href="#">Inclusion and Diversity</Link></li>
              <li><Link href="#">Privacy</Link></li>
              <li><Link href="#">Racial Equity and Justice</Link></li>
              <li><Link href="#">Supply Chain Innovation</Link></li>
            </ul>
            <h4>About Apple</h4>
            <ul>
              <li><Link href="#">Newsroom</Link></li>
              <li><Link href="#">Apple Leadership</Link></li>
              <li><Link href="#">Career Opportunities</Link></li>
              <li><Link href="#">Investors</Link></li>
              <li><Link href="#">Ethics & Compliance</Link></li>
              <li><Link href="#">Events</Link></li>
              <li><Link href="/support">Contact Apple</Link></li>
            </ul>
          </div>
        </div>
        <div className="apple-footer-more">
          More ways to shop: <Link href="#">Find an Apple Store</Link> or <Link href="#">other retailer</Link> near you. Or call 1-800-MY-APPLE (1-800-692-7753).
        </div>
        <div className="apple-footer-bottom">
          <div className="apple-footer-copyright">
            Copyright © 2026 Apple Inc. All rights reserved.
          </div>
          <div className="apple-footer-legal">
            <Link href="#">Privacy Policy</Link>
            <div className="divider">|</div>
            <Link href="#">Terms of Use</Link>
            <div className="divider">|</div>
            <Link href="#">Sales and Refunds</Link>
            <div className="divider">|</div>
            <Link href="#">Legal</Link>
            <div className="divider">|</div>
            <Link href="#">Site Map</Link>
          </div>
          <div className="apple-footer-locale">
            United States
          </div>
        </div>
      </div>
    </footer>
  );
}
