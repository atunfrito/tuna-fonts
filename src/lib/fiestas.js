// Navidad: del 20 de diciembre al 6 de enero (Reyes), el logo de dentro de la app
// lleva gorro y «acerca de» felicita las fiestas. Se pone y se quita solo.
export const enFiestas = (d = new Date()) => (d.getMonth() === 11 && d.getDate() >= 20) || (d.getMonth() === 0 && d.getDate() <= 6);
