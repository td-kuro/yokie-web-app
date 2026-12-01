// Local "Workshop Moments" gallery. Firestore documents in the `galleryImages` collection use the same shape.
// Add `postUrl` to link a photo to one Instagram post; without it, the photo links to the profile.
import catchUpPost from '../assets/gallery-ig-catch-up.jpg';
import newInTheLabPost from '../assets/gallery-ig-new-in-the-lab.jpg';
import springBloomingPost from '../assets/gallery-ig-spring-blooming.jpg';
import christmasCandles from '../assets/gallery-christmas-candles.jpg';

export const galleryImages = [
  {
    id: 'catch-up-post',
    imageUrl: catchUpPost,
    imageAlt: 'Candlelit workshop table with a brass lamp: Gather your group. Book your table.',
    postUrl: 'https://www.instagram.com/p/DgXDzABB5Hu/',
  },
  {
    id: 'new-in-the-lab-post',
    imageUrl: newInTheLabPost,
    imageAlt: 'NEW in the lab: fresh blends and sessions',
    postUrl: 'https://www.instagram.com/p/DgRDSKBgL_d/',
  },
  {
    id: 'spring-blooming-post',
    imageUrl: springBloomingPost,
    imageAlt: 'Video: jacaranda blossoms against a blue sky with the Yokie Scent logo',
    postUrl: 'https://www.instagram.com/p/DgMXmqPPq3A/',
  },
  {
    id: 'christmas-candles',
    imageUrl: christmasCandles,
    imageAlt: 'Christmas candles: dark green tree, textured sphere, gingerbread man and light green tree',
    postUrl: 'https://www.instagram.com/p/Dd0qGLJTlqM/',
  },
  // Hidden for now, along with the Car Vent workshop (see src/data/workshops.js).
  // {
  //   id: 'car-vent-bar',
  //   imageUrl: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&q=80&w=300',
  //   imageAlt: 'Car vent and pocket scent bar',
  // },
];
