import type { Translation } from '@/shared/i18n/locales/pt';

export const ptPrivacy = {
  link: 'Privacidade',
  title: 'Política de privacidade',
  updated: 'Atualizada em 28 de dezembro de 2026',
  intro:
    'O Colist é um app gratuito de listas de compras compartilhadas, mantido por uma pessoa só. Esta página diz quais dados ele guarda, para quê e como apagar.',
  sections: {
    collect: {
      title: 'Dados que o app guarda',
      body: 'Conta: nome, e-mail, foto (se houver) e senha, guardada de forma que ninguém consegue ler. Uso: suas listas, itens, categorias e o histórico de mudanças. Sessão: endereço IP e navegador de cada acesso. Suporte: os comentários, erros e arquivos que você enviar. Quando o app falha, ele também envia um relatório com o erro, a página e o navegador.',
    },
    google: {
      title: 'Entrar com o Google',
      body: 'Se você entra com o Google, o app recebe seu nome, e-mail e foto de perfil e guarda também os códigos de acesso que o Google emite para esse login. Esses dados servem para criar a conta, reconhecer você e mostrar quem você é nas listas, como explicado abaixo. O app não pede acesso a Gmail, Drive, contatos nem a outro dado da conta Google.',
    },
    sharing: {
      title: 'Quem vê seus dados',
      body: 'As pessoas de uma lista compartilhada veem o conteúdo e o histórico dela, e o nome, o e-mail e a foto de quem participa. Quem já sabe seu e-mail pode encontrar seu nome e sua foto e adicionar você a uma lista. A foto enviada ao app fica em um endereço público, mesmo depois de trocada. Apps conectados podem ler e editar suas listas e ver seu nome, e-mail e foto, e perdem o acesso em até 15 minutos depois que você desconecta. O app não vende dados, não mostra anúncios e não usa ferramentas de rastreamento.',
    },
    storage: {
      title: 'Onde e por quanto tempo',
      body: 'Os dados ficam em servidores da Amazon Web Services nos Estados Unidos, enquanto a conta existir. Registros técnicos e cópias de segurança são apagados em até 30 dias. O navegador guarda o cookie de login, suas preferências e uma cópia das listas para o app funcionar sem internet.',
    },
    rights: {
      title: 'Ver, corrigir ou apagar',
      body: 'Nome e foto podem ser mudados no perfil. Para receber uma cópia dos seus dados ou apagar a conta, escreva para o e-mail abaixo. As cópias de segurança somem em até 30 dias depois disso. Listas compartilhadas continuam com as outras pessoas, com seu nome no histórico. Comentários e relatórios de erro ficam guardados sem ligação com a conta. Se quiser que isso também saia, é só pedir.',
    },
  },
  contact: 'Contato',
} as const;

export const enPrivacy: Translation<typeof ptPrivacy> = {
  link: 'Privacy',
  title: 'Privacy policy',
  updated: 'Updated on December 28, 2026',
  intro:
    'Colist is a free app for shared shopping lists, run by one person. This page says what data it keeps, why, and how to delete it.',
  sections: {
    collect: {
      title: 'Data the app keeps',
      body: 'Account: name, email, photo (if any) and password, stored so that nobody can read it. Usage: your lists, items, categories and the history of changes. Session: IP address and browser of each sign-in. Support: the comments, errors and files you send. When the app crashes, it also sends a report with the error, the page and the browser.',
    },
    google: {
      title: 'Signing in with Google',
      body: 'If you sign in with Google, the app receives your name, email and profile photo and also keeps the access codes Google issues for that sign-in. This data is used to create the account, recognize you and show who you are in lists, as explained below. The app does not ask for access to Gmail, Drive, contacts or any other Google account data.',
    },
    sharing: {
      title: 'Who sees your data',
      body: 'People in a shared list see its content and history, and the name, email and photo of everyone in it. Anyone who already knows your email can find your name and photo and add you to a list. A photo uploaded to the app sits at a public address, even after you replace it. Connected apps can read and edit your lists and see your name, email and photo, and lose access within 15 minutes after you disconnect them. The app does not sell data, show ads or use tracking tools.',
    },
    storage: {
      title: 'Where and for how long',
      body: 'Data is kept on Amazon Web Services servers in the United States for as long as the account exists. Technical logs and backups are deleted within 30 days. Your browser keeps the sign-in cookie, your preferences and a copy of the lists so the app works offline.',
    },
    rights: {
      title: 'See, correct or delete',
      body: 'You can change your name and photo in the profile. To get a copy of your data or delete the account, write to the email below. Backups are gone within 30 days after that. Shared lists stay with the other people, with your name in the history. Comments and error reports are kept with no link to the account. If you want those removed too, just ask.',
    },
  },
  contact: 'Contact',
};

export const esPrivacy: Translation<typeof ptPrivacy> = {
  link: 'Privacidad',
  title: 'Política de privacidad',
  updated: 'Actualizada el 28 de diciembre de 2026',
  intro:
    'Colist es una app gratuita de listas de compras compartidas, mantenida por una sola persona. Esta página dice qué datos guarda, para qué y cómo borrarlos.',
  sections: {
    collect: {
      title: 'Datos que guarda la app',
      body: 'Cuenta: nombre, correo, foto (si hay) y contraseña, guardada de forma que nadie puede leerla. Uso: tus listas, artículos, categorías y el historial de cambios. Sesión: dirección IP y navegador de cada acceso. Soporte: los comentarios, errores y archivos que envíes. Cuando la app falla, también envía un informe con el error, la página y el navegador.',
    },
    google: {
      title: 'Entrar con Google',
      body: 'Si entras con Google, la app recibe tu nombre, correo y foto de perfil y guarda también los códigos de acceso que Google emite para ese inicio de sesión. Estos datos sirven para crear la cuenta, reconocerte y mostrar quién eres en las listas, como se explica abajo. La app no pide acceso a Gmail, Drive, contactos ni a otros datos de la cuenta de Google.',
    },
    sharing: {
      title: 'Quién ve tus datos',
      body: 'Las personas de una lista compartida ven su contenido y su historial, y el nombre, el correo y la foto de quienes participan. Quien ya sabe tu correo puede encontrar tu nombre y tu foto y agregarte a una lista. La foto enviada a la app queda en una dirección pública, incluso después de cambiarla. Las apps conectadas pueden leer y editar tus listas y ver tu nombre, correo y foto, y pierden el acceso en un máximo de 15 minutos después de que las desconectas. La app no vende datos, no muestra anuncios y no usa herramientas de rastreo.',
    },
    storage: {
      title: 'Dónde y por cuánto tiempo',
      body: 'Los datos están en servidores de Amazon Web Services en Estados Unidos mientras exista la cuenta. Los registros técnicos y las copias de seguridad se borran en un máximo de 30 días. El navegador guarda la cookie de inicio de sesión, tus preferencias y una copia de las listas para que la app funcione sin internet.',
    },
    rights: {
      title: 'Ver, corregir o borrar',
      body: 'Puedes cambiar tu nombre y tu foto en el perfil. Para recibir una copia de tus datos o borrar la cuenta, escribe al correo de abajo. Las copias de seguridad desaparecen en un máximo de 30 días después. Las listas compartidas siguen con las demás personas, con tu nombre en el historial. Los comentarios y los informes de error se guardan sin relación con la cuenta. Si quieres que eso también se borre, solo pídelo.',
    },
  },
  contact: 'Contacto',
};
