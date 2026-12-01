import { Link } from 'react-router-dom';
import classes from './Categories.module.css';

import iphoneImage from '../../assets/images/product_1.png';
import macImage from '../../assets/images/product_2.png';
import ipadImage from '../../assets/images/product_3.png';
import watchImage from '../../assets/images/product_4.png';
import airpodsImage from '../../assets/images/product_5.png';

const categories = [
  {
    name: 'iPhone',
    category: 'iphone',
    image: iphoneImage,
  },
  {
    name: 'Mac',
    category: 'mac',
    image: macImage,
  },
  {
    name: 'iPad',
    category: 'ipad',
    image: ipadImage,
  },
  {
    name: 'Watch',
    category: 'watch',
    image: watchImage,
  },
  {
    name: 'AirPods',
    category: 'airpod',
    image: airpodsImage,
  },
];

const Categories = () => {
  return (
    <section className={classes.categories}>
      <div className={classes.container}>
        {/* Heading */}
        <div className={classes.heading}>
          <p className={classes.subtitle}>
            CAREFULLY CREATED COLLECTIONS
          </p>

          <h2 className={classes.title}>
            BROWSE OUR CATEGORIES
          </h2>
        </div>

        {/* Categories */}
        <div className={classes.categoryGrid}>
          {categories.map((category, index) => (
            <Link
              key={category.category}
              to={`/shop?category=${category.category}`}
              className={`${classes.categoryCard} ${
                index < 2 ? classes.largeCard : classes.smallCard
              }`}
            >
              <img
                src={category.image}
                alt={category.name}
                className={classes.categoryImage}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;