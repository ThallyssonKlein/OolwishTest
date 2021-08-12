import * as RNLocalize from 'react-native-localize';

const pt_BR = {
  home: {
    navbar: {
      button: 'Trocar de herói',
    },
  },
  onboarding: {
    presentationScreen: {
      typingText: 'Digite o seu herói',
      steps: [
        {
          title: 'Bem vindo ao APP da Marvel',
          description: 'Podemos mostrar os quadrinhos do seu herói favorito',
        },
        {
          title: 'É simples',
          description: 'Você só precisa digitar o nome do herói',
        },
        {
          title: 'Todas as histórias em quadrinhos em suas mãos',
          description: 'Vamos procurar os quadrinhos do seu herói',
        },
      ],
    },
    askHeroScreen: {
      textInputPlaceHolder: 'Digite o seu herói favorito',
      button: 'SALVAR',
      validateAndSaveHero: {
        alertTitle: 'Você deve preencher o nome do seu herói',
        alertDescription: 'O nome do herói é obrigatório',
      },
      saveHero: [
        {
          alertDescription:
            'Não se preocupe, você provavelmente digitou corretamente, mas seu herói não foi encontrado no banco de dados da Marvel',
          alertTitle: 'Herói não encontrado :(',
        },
        {
          alertDescription:
            'Infelizmente nós tivemos um problema de conexão com a Marvel',
          alertTitle: 'Marvel está offline :(',
        },
        {
          alertDescription:
            'Não se preocupe, já estamos trabalhando para consertar isso',
          alertTitle: 'Ocorreu um erro inesperado',
        },
      ],
    },
  },
};

const en_US = {
  home: {
    navbar: {
      button: 'Change my hero',
    },
  },
  onboarding: {
    presentationScreen: {
      typingText: 'Type your hero',
      steps: [
        {
          title: 'Wellcome to the Marvel App',
          description: 'We can show you the comics of your favorite hero',
        },
        {
          title: "It's simple",
          description: "You only need to type the hero's name",
        },
        {
          title: 'All comics in your hands',
          description: "We'll look for the comics of your hero",
        },
      ],
    },
    askHeroScreen: {
      textInputPlaceHolder: 'Type your favorite hero',
      button: 'SAVE',
      validateAndSaveHero: {
        alertDescription: "You must enter your hero's name",
        alertTitle: "The hero's name is required",
      },
      saveHero: [
        {
          alertDescription:
            "Don't worry, you probably typed correctly but your hero wasn't found on the Marvel's database",
          alertTitle: 'Hero not found :(',
        },
        {
          alertDescription:
            'Unfortunately we had an error connecting with Marvel',
          alertTitle: 'Marvel is offline :(',
        },
        {
          alertDescription: "Don't worry, we're already working on to fix this",
          alertTitle: 'An unexpected error has occurred',
        },
      ],
    },
  },
};

function buildStrings() {
  switch (RNLocalize.getCountry()) {
    case 'BR':
      return pt_BR;
    default:
      return en_US;
  }
}

export default buildStrings();
