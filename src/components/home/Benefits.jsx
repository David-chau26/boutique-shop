import classes from './Benefits.module.css';

const benefits = [
  {
    title: 'FREE SHIPPING',
    description: 'Free shipping worldwide',
  },
  {
    title: '24 X 7 SERVICE',
    description: 'Free shipping worldwide',
  },
  {
    title: 'FESTIVAL OFFER',
    description: 'Free shipping worldwide',
  },
];

const Benefits = () => {
  return (
    <section className={classes.benefits}>
      <div className={classes.container}>
        <div className={classes.benefitGrid}>
          {benefits.map((benefit) => (
            <div
              className={classes.benefitItem}
              key={benefit.title}
            >
              <h6 className={classes.title}>
                {benefit.title}
              </h6>

              <p className={classes.description}>
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;