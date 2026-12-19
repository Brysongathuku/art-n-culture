import Portrait from './Portrait';
import styles from './About.module.css';

const occasions = ['Birthdays', 'Weddings', 'Graduations', 'New homes', 'Family photos', 'Loved ones we miss'];

export default function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <h2 id="about-title">What is <span>Art n Culture?</span></h2>
          <p className={styles.lead}>
            We are a portrait shop in Nairobi CBD. We turn the photos on your phone into portraits for your wall and
            put your favourite words on hanging quotes. We also{' '}
            <a href="/services/event-decoration">decorate events</a> and bring the{' '}
            <a href="/services/karaoke">karaoke</a>.
          </p>
          <h3>For the moments that matter</h3>
          <ul>
            {occasions.map((occasion) => <li key={occasion}>{occasion}</li>)}
          </ul>
        </div>
        <div className={styles.pictures}>
          <Portrait id="white-tee-silver" sizes="(max-width: 860px) 40vw, 20vw" />
          <Portrait id="denim-jacket" sizes="(max-width: 860px) 40vw, 20vw" />
        </div>
      </div>
    </section>
  );
}
