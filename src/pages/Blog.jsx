import seaworldImg from "../assets/seaworld.jpeg"
import movieImg from "../assets/movie.jpg"
import easterImg from "../assets/easter.jpg"

function Blog() {
  return (
    <main className="blog-page">
      <div className="section">
        <h2>My Blog</h2>
        <p>Welcome to my blog! This is what I did during Spring Break!</p>

        <article className="blog-post">
          <h3>Spring Break 2026</h3>

          <p>
              Going into Spring Break, I didn't really have anything planned. My family have a 
              one year pass for Seaworld, so they were like why not go for this Spring Break. We 
              decided to go with my niece and nephew since they love seeing sea animals mainly dolphins 
              and orcas
          </p>
          <p>
              We mainly focused on going to the shows instead of rides since there were kids. The shows 
              were entertaining especially the one where the dude uses a water jetpack. In the stingray 
              area, the kids were able to touch one of the stingrays. My favorite part was going on the 
              gondola ride because of the beautiful view and relaxing ride. I was able to take a picture 
              of this great view.
          </p>
          <img src={seaworldImg} alt="Seaworld Gondola View"/>

          <p>
              Towards the middle of the week, I was mainly binging a lot of TV Shows and watching sports. 
              Then I got a text from my cousin if I wanted to watch a movie. It's been so long since I 
              watched a movie in the movie theater, so I was definitely down.
          </p>
          <p>
              The movie we went to watch was Project Hail Mary and I came in without watching any trailers for 
              it to get the full experience. I've heard a lot of good things about it, so my expectations
              were high. It did not disappoint and it is definitely the best movie out right now. I did not
              take a picture of the movie screen, so here is an image of the movie poster.
          </p>
          <img src={movieImg} alt="Project Hail Mary Poster"/>

          <p>
              To wrap up Spring Break, it was Easter Sunday which meant that it was egg hunting for the kids.
              We went church and afterwards, to my uncle's house so the kids could do the egg hunting. My nephew 
              was able to get a lot of eggs and was kind enough to give me some candy from the eggs. 
          </p>
          <p>
              This was a great way to end the break since I got time to spend with my family and create memories. 
              The break was able to make me relax and basically reset for the upcoming week. I was able to take 
              a picture of my nephew getting some eggs, so here it is.
          </p>
          <img src={easterImg} alt="Easter Egg Hunt"/>

        </article>
      </div>
    </main>
  );
}

export default Blog;