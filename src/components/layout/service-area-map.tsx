const embed = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d191972.3726045972!2d174.7542577!3d-41.25296015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d38b1fc49e974cb%3A0xa00ef63a213b470!2sWellington%2C%20New%20Zealand!5e0!3m2!1sen!2sin!4v1796026972987!5m2!1sen!2sin";

export function ServiceAreaMap() {
  return <section className="service-area-map" aria-label="Service area map">
    <iframe className="service-map-frame" src={embed} title="Map of Wellington, Lower Hutt and Upper Hutt service areas" width="100%" height="450" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
  </section>;
}
