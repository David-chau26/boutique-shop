import { Link } from "react-router-dom";
import bannerImage from "../../assets/images/banner1.jpg";
import classes from "./Banner.module.css";

const Banner = () => {
  return (
    <section className={classes.banner}>
      <div className={classes.container}>
        {/* Banner content */}
        <div className={classes.bannerContent}>
          <p className={classes.subtitle}>NEW INSPIRATION 2020</p>

          <h1 className={classes.title}>
            20% OFF ON NEW
            <br />
            SEASON
          </h1>

          <Link to="/shop" className={classes.shopButton}>
            Browse collections
          </Link>
        </div>

        {/* Banner image */}
        <div className={classes.imageWrapper}>
          <img
            src={bannerImage}
            alt="New collection"
            className={classes.bannerImage}
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
