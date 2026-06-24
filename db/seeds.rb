Comment.destroy_all
Post.destroy_all
User.destroy_all

admin = User.create!(
  name: "Marta Quetzal",
  email: "admin@atlas.test",
  password: "password",
  role: "admin"
)

editor = User.create!(
  name: "Ana Nova",
  email: "editor@atlas.test",
  password: "password",
  role: "editor"
)

explorer = User.create!(
  name: "Luis Brújula",
  email: "explorer@atlas.test",
  password: "password",
  role: "explorer"
)

aerolith = Post.create!(
  title: "Aerolith, la ciudad que flota sobre las tormentas",
  excerpt: "Una ciudad suspendida sobre un océano de nubes eléctricas.",
  body: <<~TEXT,
    Aerolith permanece suspendida sobre una región de tormentas permanentes.

    Sus edificios están construidos con una piedra ligera que parece reaccionar
    a los campos magnéticos del planeta. Los habitantes utilizan enormes velas
    metálicas para desplazar lentamente la ciudad y evitar las zonas de mayor
    actividad eléctrica.

    Aunque sus habitantes reciben visitantes, ciertas áreas centrales están
    protegidas y solo pueden ser exploradas por miembros del consejo.
  TEXT
  published: true,
  author: editor
)

crystal_forest = Post.create!(
  title: "El bosque de cristal de Lumeria",
  excerpt: "Árboles transparentes que almacenan recuerdos mediante la luz.",
  body: <<~TEXT,
    En Lumeria, los árboles no están formados por madera, sino por estructuras
    transparentes similares al cristal.

    Durante el día absorben la luz y registran sonidos, movimientos y cambios
    ambientales. Durante la noche, los recuerdos almacenados aparecen como
    imágenes luminosas dentro de los troncos.

    Los habitantes de las aldeas cercanas consideran que el bosque funciona
    como la memoria colectiva del planeta.
  TEXT
  published: true,
  author: editor
)

mars_colony = Post.create!(
  title: "Colonia marciana Aurora",
  excerpt: "Una colonia subterránea construida bajo una antigua llanura volcánica.",
  body: <<~TEXT,
    Aurora es una colonia establecida debajo de una extensa región volcánica.

    Sus habitantes cultivan alimentos en cámaras presurizadas y utilizan
    energía geotérmica para mantener la temperatura de los sectores habitables.

    El acceso a los laboratorios centrales permanece restringido mientras se
    investigan señales encontradas bajo la superficie.
  TEXT
  published: false,
  author: admin
)

nereida = Post.create!(
  title: "Las bibliotecas sumergidas de Nereida",
  excerpt: "Archivos antiguos protegidos bajo las aguas de un planeta oceánico.",
  body: <<~TEXT,
    Las bibliotecas de Nereida se encuentran dentro de estructuras submarinas
    construidas antes de que el nivel de los océanos cubriera completamente el
    planeta.

    Los registros se almacenan en pequeñas esferas minerales capaces de
    proyectar textos e imágenes. Los guardianes submarinos permiten consultar
    parte de la colección, pero conservan cerradas las cámaras más antiguas.
  TEXT
  published: true,
  author: admin
)

Comment.create!(
  post: aerolith,
  user: admin,
  body: "La descripción de los sistemas magnéticos resulta especialmente interesante."
)

Comment.create!(
  post: aerolith,
  user: explorer,
  body: "Sería útil documentar cómo reciben a los visitantes."
)

Comment.create!(
  post: crystal_forest,
  user: explorer,
  body: "La relación entre luz y memoria parece única en este mundo."
)

Comment.create!(
  post: nereida,
  user: editor,
  body: "Este reporte podría ampliarse con información sobre los guardianes."
)

puts "Datos semilla creados correctamente."
puts "Usuarios: #{User.count}"
puts "Reportes: #{Post.count}"
puts "Comentarios: #{Comment.count}"