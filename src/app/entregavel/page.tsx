
// src/app/entregavel/page.tsx
"use client";
import { useState, useMemo, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from '@/components/ui/separator';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const recipes = [
    {
      id: "fraldinha",
      title: "1. Fraldinha no disco de arado",
      ingredients: [
        "1,5 kg de fraldinha",
        "Manteiga a gosto",
        "Sal de parrilla a gosto",
        "3 cebolas cortadas em rodelas",
        "4 tomates picados em cubos",
        "Pimenta-do-reino a gosto",
        "Palmito a gosto",
        "Pimenta biquinho a gosto",
        "200 g de muçarela picada em cubos",
      ],
      instructions: [
        "Retire a gordura da fraldinha;",
        "Coloque o disco de arado sobre o fogo e deixe a manteiga derreter;",
        "Sele os dois lados da fraldinha no disco de arado;",
        "Tempere com sal de parrilla durante a selagem;",
        "Retire a carne e deixe descansar um pouco;",
        "Enquanto isso, refogue a cebola;",
        "Tempere com pimenta e sal;",
        "Adicione o tomate;",
        "Corte a fraldinha em cubos;",
        "Retorne para o disco de arado;",
        "Acrescente o palmito, a pimenta biquinho e o queijo;",
        "Deixe até o queijo começar a desmanchar e sirva-se.",
      ],
    },
    {
      id: "farofa",
      title: "2. Farofa de linguiça no disco de arado",
      ingredients: [
        "200 g de bacon",
        "Azeite a gosto",
        "4 linguiças toscana",
        "1 linguiça calabresa defumada cortada em cubos",
        "1 cebola em pétalas",
        "100 g de manteiga",
        "2 dentes de alho picados",
        "1/2 xícara de azeitonas",
        "6 pimentas biquinho fatiadas",
        "Pimenta-do-reino a gosto",
        "Sal a gosto",
        "500 g de farinha de mandioca",
        "1/2 xícara de cheiro-verde",
        "15 ovos de codorna cozidos",
      ],
      instructions: [
        "Aqueça o disco de arado e frite o bacon em um pouco de azeite;",
        "Em seguida, adicione as linguiças sem pele;",
        "Por último, adicione a calabresa;",
        "Quando a calabresa dourar, coloque a cebola e metade da manteiga;",
        "Assim que a cebola dourar, adicione o alho, as azeitonas, as pimentas biquinho, a pimenta-do-reino, o restante da manteiga e o sal;",
        "Misture bem e adicione a farinha de mandioca;",
        "Finalize com o cheiro-verde e os ovos de codorna;",
        "Sirva-se.",
      ],
    },
    {
        id: "arroz-com-linguica",
        title: "3. Arroz com linguiça",
        ingredients: [
          "1 fio de óleo",
          "1 kg de linguiça toscana picada",
          "1 cebola picada",
          "1 pimentão pequeno picado",
          "3 dentes de alho picados",
          "1 cenoura grande picada",
          "1 tomate pequeno picado",
          "3 xícaras de arroz cru",
          "6 xícaras de água",
          "Sal a gosto",
          "Salsinha a gosto",
          "Cebolinha a gosto",
        ],
        instructions: [
          "Esquente o disco de arado e coloque 1 fio de óleo;",
          "Frite a linguiça;",
          "Adicione a cebola, o pimentão e refogue;",
          "Acrescente o alho e refogue mais um pouco;",
          "Em seguida, coloque a cenoura e o tomate para refogar;",
          "Por último, adicione o arroz e cubra com água;",
          "Tempere com sal e tampe a panela;",
          "Retire do fogo;",
          "Finalize com salsinha e cebolinha;",
          "Tampe por mais 10 minutos;",
          "Aproveite!",
        ],
      },
      {
        id: "feijao-tropeiro",
        title: "4. Feijão tropeiro no disco de arado",
        ingredients: [
          "1 e ½ xícara de feijão branco",
          "Água para cobrir o feijão",
          "1 maço de couve",
          "Banha de porco",
          "1 e ½ xícara de toucinho",
          "1 e ½ xícara de bacon",
          "4 linguiças toscana",
          "3 ovos",
          "5 dentes de alho",
          "1 cebola grande",
          "2 xícaras de farinha de mandioca",
          "Sal a gosto",
          "Pimenta-do-reino a gosto",
          "Salsinha a gosto",
          "Cebolinha a gosto",
        ],
        instructions: [
          "Coloque o feijão na panela de pressão e cubra com água;",
          "Retire o final do talo das folhas de couve;",
          "Enrole o maço de couve como um charuto e pique bem fininho;",
          "Despeje um pouco de banha de porco no disco de arado;",
          "Frite o toucinho, com sal e pimenta;",
          "Retire do disco e coloque em uma panela;",
          "Frite o bacon e reserve;",
          "Em seguida repita o processo com a linguiça e os ovos;",
          "Doure a cebola e o alho e reserve;",
          "Cozinhe a couve e reserve;",
          "Adicione a farinha de mandioca;",
          "Assim que dourar, retorne todos os ingredientes para o disco;",
          "Adicione o feijão e misture bem;",
          "Finalize com salsinha e cebolinha, e sirva-se.",
        ],
      },
      {
        id: "entrevero",
        title: "5. Entrevero no disco de arado",
        ingredients: [
          "Óleo para fritar",
          "300 g de bacon fatiado",
          "300 g de peito de frango em cubos",
          "Sal a gosto",
          "300 g de linguiça de pernil cortada",
          "300 g de alcatra em cubos",
          "1 gomo de calabresa defumada picada",
          "3 cebolas em pétalas",
          "1 pimentão vermelho em cubos",
          "1 pimentão amarelo em cubos",
          "2 tomates picados",
          "2 dentes de alho picados",
          "1/2 xícara de pinhão cozido e descascado",
          "1 pimenta dedo-de-moça picada",
          "Cheiro-verde a gosto",
          "21 mini-pães franceses",
        ],
        instructions: [
          "Aqueça o disco de arado e adicione o óleo;",
          "Frite o bacon e arraste para a borda do disco;",
          "Repita o passo 2 com o peito de frango, as linguiças, a alcatra e a calabresa;",
          "Tempere com sal o frango e a alcatra;",
          "Em seguida, doure e arraste para a borda do disco as cebolas, os pimentões, o tomate e o alho;",
          "Adicione o pinhão e espere aquecer;",
          "Misture todos os ingredientes e coloque a pimenta e o cheiro-verde por cima;",
          "Decore as bordas do disco com os mini-pães e sirva-se.",
        ],
      },
      {
        id: "vaca-atolada",
        title: "6. Vaca atolada no disco de arado",
        ingredients: [
          "3 kg de costela bovina",
          "1 cabeça de alho",
          "Pimenta-do-reino",
          "Sal a gosto",
          "1 fio de azeite",
          "Papel celofane",
          "1 cebola",
          "Água a gosto",
          "3 tomates",
          "Pimenta calabresa a gosto",
          "Pimenta biquinho a gosto",
          "Páprica a gosto",
          "1 kg de mandioca pré-cozida",
          "Cheiro-verde a gosto",
        ],
        instructions: [
          "Corte a costela em pedaços menores;",
          "Tempere com alho, pimenta-do-reino, sal e azeite;",
          "No papel celofane, faça uma cama de cebolas;",
          "Coloque os pedaços de costela por cima;",
          "Cubra com mais cebolas;",
          "Enrole o celofane como se fosse um bombom;",
          "Amarre as pontas do celofane e leve para a churrasqueira com braseiro alto a 60 cm da brasa;",
          "Depois, retire da churrasqueira, coloque em uma tigela e reserve;",
          "Corte os tomates e reserve;",
          "Pegue o disco de arado e coloque o azeite;",
          "Frite o alho;",
          "Adicione um pouco de água e acrescente os tomates, o sal, as pimentas e a páprica;",
          "Mexa bem e adicione a mandioca;",
          "Acrescente a costela;",
          "Assim que o caldo engrossar, coloque o cheiro-verde e aproveite!",
        ],
      },
      {
        id: "macarronada",
        title: "7. Macarronada no disco de arado",
        ingredients: [
          "6 tomates maduros",
          "1 cebola",
          "4 dentes de alho",
          "500 g de linguiça toscana",
          "Sal a gosto",
          "Pimenta-do-reino a gosto",
          "1 xícara de azeite",
          "100 g de extrato de tomate",
          "1 pitada de açúcar",
          "Manteiga a gosto",
          "Manjericão a gosto",
          "Queijo parmesão a gosto",
          "200 g de azeitonas",
          "500 g de macarrão pré-cozido",
        ],
        instructions: [
          "Grelhe o tomate, a cebola e o alho;",
          "Retire da grelha e coloque as linguiças;",
          "Soque os tomates;",
          "Tempere com sal, pimenta-do-reino e azeite;",
          "Adicione o extrato de tomate e misture;",
          "Coloque o açúcar e reserve;",
          "Pique a cebola, o alho e as linguiças;",
          "No disco de arado, adicione a manteiga e o azeite;",
          "Adicione o alho, a cebola e as linguiças;",
          "Quando fritar, despeje o molho de tomate;",
          "Misture bem e adicione as azeitonas, o manjericão e o macarrão;",
          "Mexa mais um pouco, retire do fogo e coloque mais manjericão antes de servir.",
        ],
      },
      {
        id: "yakisoba",
        title: "8. Yakisoba no disco de arado",
        ingredients: [
          "Óleo de gergelim",
          "400 g de tirinhas de frango",
          "Pimenta-do-reino a gosto",
          "Alho picado a gosto",
          "Gengibre ralado a gosto",
          "400 g de tirinhas de carne",
          "1 cebola grande picada em pedaços médios",
          "1 cenoura cortada",
          "1 pimentão",
          "1/2 maço pequeno de brócolis",
          "1/2 repolho pequeno",
          "1/2 maço pequeno de couve-flor al dente",
          "Salsinha a gosto",
          "Sal a gosto",
          "300 g de macarrão para yakisoba cozido",
          "6 colheres de sopa de molho shoyu",
          "Maizena misturada em um copo de água para engrossar o caldo",
        ],
        instructions: [
          "Coloque o óleo de gergelim no disco de arado e grelhe os pedaços de frango;",
          "Tempere com pimenta-do-reino, alho e gengibre;",
          "Puxe o frango para as bordas do disco;",
          "Adicione a carne picada e repita o passo 2;",
          "Repita o passo 3 com a carne;",
          "Acrescente a cebola, a cenoura, o pimentão e refogue;",
          "Em seguida coloque o brócolis, o repolho e a couve-flor;",
          "Tempere novamente com pimenta e gengibre;",
          "Misture devagar e entre com a salsinha;",
          "Coloque o sal;",
          "Finalize com o shoyu e retire o disco do fogo;",
          "Em uma frigideira, frite o macarrão com óleo de gergelim e gengibre;",
          "Retire do fogo;",
          "Retorne o disco com o restante dos ingredientes para o fogo e coloque a maizena;",
          "Coloque o macarrão frito e aproveite.",
        ],
      },
      {
        id: "paella-caipira",
        title: "9. Paella caipira no disco de arado",
        ingredients: [
          "1 fio de óleo",
          "300 g de bacon",
          "300 g de calabresa",
          "400 g de costelinha suína",
          "400 g de carne bovina",
          "400 g de pernil suíno",
          "400 g de peito de frango",
          "400 g de linguiça fina",
          "1 cabeça de alho",
          "2 cebolas",
          "4 colheres de sopa de açafrão da terra",
          "4 xícaras de arroz",
          "Água quente para cobrir o arroz",
          "2 latas de milho",
          "300 g de ervilha fresca",
          "300 g de cenoura",
          "280 g de azeitonas",
          "Cheiro-verde a gosto",
          "1 pimentão verde",
          "1 pimentão vermelho",
          "1 pimentão amarelo",
          "2 cartelas de ovos de codorna",
          "Torresmo pururuca a gosto",
          "Papel alumínio",
        ],
        instructions: [
          "No disco de arado, acrescente o óleo;",
          "Frite o bacon e puxe para a borda do disco;",
          "Repita o processo com a calabresa, a costelinha, a carne bovina, o pernil, o peito de frango e a linguiça;",
          "Doure o alho, a cebola e acrescente o açafrão da terra;",
          "Coloque o arroz e cubra com água;",
          "Quando o arroz cozinhar, adicione o milho, a ervilha, a cenoura e as azeitonas;",
          "Misture todos os ingredientes e jogue cheiro-verde por cima;",
          "Decore o prato com pimentões, ovos de codorna, torresmo e tampe com papel alumínio;",
          "Deixe por 10 minutos e sirva-se.",
        ],
      },
      {
        id: "baiao-de-dois",
        title: "10. Baião de dois no disco de arado",
        ingredients: [
          "3 cebolas roxas",
          "1 fio de azeite",
          "Feijão de corda pré-cozido a gosto",
          "Água para cobrir o feijão",
          "Carne seca pré-cozida a gosto",
          "3 xícaras de arroz",
          "Manteiga de garrafa a gosto",
          "Queijo coalho a gosto",
          "Coentro a gosto",
        ],
        instructions: [
          "Corte as cebolas em cubos;",
          "Doure as cebolas no azeite;",
          "Adicione o feijão e cubra com água;",
          "Coloque a carne seca;",
          "Em seguida, adicione o arroz;",
          "Acrescente um pouco de manteiga de garrafa;",
          "Misture bem e cubra com água;",
          "Adicione o queijo picado;",
          "Quando a água secar, retire do forno e finalize com o coentro.",
        ],
      },
    {
        id: "picanha-suina-abacaxi",
        title: "11. Picanha suína com abacaxi",
        ingredients: [
          "1 peça de picanha suína (aprox. 800g)",
          "1 abacaxi em rodelas",
          "Sal grosso a gosto",
          "Pimenta-do-reino a gosto",
          "Azeite",
        ],
        instructions: [
          "Tempere a picanha suína com sal grosso e pimenta-do-reino;",
          "Aqueça o disco de arado com um fio de azeite;",
          "Sele a picanha de todos os lados, começando pela gordura;",
          "Quando estiver dourada, empurre para a borda;",
          "Grelhe as fatias de abacaxi no centro do disco;",
          "Fatie a picanha e sirva com o abacaxi grelhado.",
        ],
      },
      {
        id: "linguica-cuiabana-mandioca",
        title: "12. Linguiça cuiabana com mandioca",
        ingredients: [
          "500g de linguiça cuiabana",
          "500g de mandioca cozida e cortada em cubos",
          "1 cebola em rodelas",
          "Manteiga de garrafa",
          "Cheiro-verde picado",
        ],
        instructions: [
          "Aqueça o disco com manteiga de garrafa;",
          "Frite a linguiça cuiabana até dourar;",
          "Adicione a cebola e refogue;",
          "Acrescente a mandioca cozida e deixe dourar;",
          "Misture tudo, salpique cheiro-verde e sirva.",
        ],
      },
      {
        id: "coracao-frango-acebolado",
        title: "13. Coração de frango acebolado",
        ingredients: [
          "1kg de coração de frango limpo",
          "2 cebolas grandes em rodelas",
          "4 dentes de alho picados",
          "Molho shoyu a gosto",
          "Sal e pimenta-do-reino a gosto",
        ],
        instructions: [
          "Tempere os corações com sal e pimenta;",
          "Aqueça o disco com azeite e frite os corações;",
          "Quando estiverem dourados, adicione o alho e a cebola;",
          "Refogue até a cebola ficar macia;",
          "Regue com shoyu, misture e sirva como aperitivo.",
        ],
      },
      {
        id: "arroz-carreteiro",
        title: "14. Arroz carreteiro completo",
        ingredients: [
          "500g de carne seca dessalgada e desfiada",
          "200g de bacon picado",
          "1 calabresa em rodelas",
          "2 xícaras de arroz",
          "1 cebola picada",
          "3 dentes de alho picados",
          "Cheiro-verde, sal e pimenta a gosto",
        ],
        instructions: [
          "No disco, frite o bacon e a calabresa;",
          "Adicione a carne seca e refogue;",
          "Junte a cebola e o alho, e deixe dourar;",
          "Acrescente o arroz e frite um pouco;",
          "Cubra com água quente (o dobro do volume do arroz);",
          "Cozinhe até a água secar, finalize com cheiro-verde.",
        ],
      },
      {
        id: "moqueca-peixe",
        title: "15. Moqueca de peixe no disco",
        ingredients: [
          "800g de postas de peixe branco (cação, robalo)",
          "1 pimentão vermelho e 1 amarelo em rodelas",
          "2 tomates em rodelas",
          "1 cebola em rodelas",
          "200ml de leite de coco",
          "Azeite de dendê, coentro, sal e limão",
        ],
        instructions: [
          "Tempere o peixe com sal e limão;",
          "No disco, faça camadas com cebola, pimentões e tomate;",
          "Regue com azeite de dendê e coloque as postas de peixe;",
          "Adicione o leite de coco e cozinhe em fogo baixo;",
          "Quando o peixe estiver cozido, finalize com coentro.",
        ],
      },
      {
        id: "carne-sol-aipim",
        title: "16. Carne de sol com aipim",
        ingredients: [
          "1kg de carne de sol dessalgada em cubos",
          "1kg de aipim (mandioca) cozido",
          "2 cebolas roxas em pétalas",
          "Manteiga de garrafa",
          "Coentro picado",
        ],
        instructions: [
          "Aqueça o disco com manteiga de garrafa;",
          "Frite a carne de sol até ficar bem dourada;",
          "Adicione a cebola roxa e refogue;",
          "Junte o aipim cozido e deixe fritar junto com a carne;",
          "Finalize com coentro picado e sirva quente.",
        ],
      },
      {
        id: "iscas-figado-jilo",
        title: "17. Iscas de fígado com jiló",
        ingredients: [
          "800g de fígado bovino em iscas",
          "6 jilós em rodelas finas",
          "1 cebola grande fatiada",
          "Sal, pimenta-do-reino e cominho a gosto",
          "Azeite",
        ],
        instructions: [
          "Tempere o fígado com sal, pimenta e cominho;",
          "Aqueça o disco com azeite e frite o fígado rapidamente;",
          "Retire o fígado e reserve;",
          "No mesmo disco, refogue a cebola e o jiló;",
          "Quando o jiló estiver macio, volte o fígado para o disco;",
          "Misture tudo e sirva imediatamente.",
        ],
      },
      {
        id: "pacoca-carne-seca",
        title: "18. Paçoca de carne seca",
        ingredients: [
          "500g de carne seca desfiada",
          "500g de farinha de mandioca",
          "1 cebola roxa picada",
          "4 dentes de alho amassados",
          "Manteiga de garrafa",
          "Cheiro-verde",
        ],
        instructions: [
          "No disco, aqueça a manteiga de garrafa;",
          "Refogue a cebola e o alho;",
          "Adicione a carne seca e frite bem;",
          "Aos poucos, vá adicionando a farinha e mexendo;",
          "A paçoca deve ficar úmida. Se precisar, adicione mais manteiga;",
          "Finalize com cheiro-verde.",
        ],
      },
      {
        id: "galinhada-disco",
        title: "19. Galinhada no disco",
        ingredients: [
          "1 frango inteiro em pedaços",
          "2 xícaras de arroz",
          "1 lata de milho verde",
          "1 cenoura picada",
          "Açafrão (cúrcuma) a gosto",
          "Pequi (opcional)",
          "Cheiro-verde",
        ],
        instructions: [
          "Tempere e doure o frango no disco quente com óleo;",
          "Adicione cebola, alho e refogue;",
          "Junte o arroz, açafrão, cenoura, milho e o pequi;",
          "Cubra com água quente e cozinhe até o arroz secar;",
          "Finalize com cheiro-verde picado.",
        ],
      },
      {
        id: "rabada-agriao",
        title: "20. Rabada com agrião no disco",
        ingredients: [
          "1,5kg de rabada",
          "2 maços de agrião",
          "2 cebolas picadas",
          "4 tomates picados",
          "Pimentão, alho, sal e pimenta a gosto",
        ],
        instructions: [
          "Cozinhe a rabada na pressão até ficar macia;",
          "No disco, refogue os temperos (cebola, alho, pimentão);",
          "Adicione a rabada cozida e o caldo do cozimento;",
          "Deixe o caldo engrossar;",
          "Desligue o fogo, adicione o agrião e tampe por 5 minutos;",
          "Sirva com arroz branco.",
        ],
      },
      {
        id: "costelinha-barbecue",
        title: "21. Costelinha suína ao molho barbecue",
        ingredients: [
          "1kg de costelinha suína em pedaços",
          "1 xícara de molho barbecue",
          "Sal e pimenta a gosto",
        ],
        instructions: [
          "Tempere a costelinha com sal e pimenta;",
          "Sele a costelinha no disco quente;",
          "Pincele o molho barbecue e continue virando até caramelizar;",
          "Sirva com batatas rústicas.",
        ],
      },
      {
        id: "camarao-alho-oleo",
        title: "22. Camarão alho e óleo",
        ingredients: [
          "1kg de camarão grande e limpo",
          "1 cabeça de alho fatiada",
          "Azeite extra virgem",
          "Pimenta calabresa a gosto",
          "Salsinha picada e limão",
        ],
        instructions: [
          "Aqueça o azeite no disco e doure o alho;",
          "Adicione o camarão e a pimenta;",
          "Salteie até o camarão ficar rosado (cuidado para não passar do ponto);",
          "Finalize com salsinha e gotas de limão.",
        ],
      },
      {
        id: "batata-rustica-alecrim",
        title: "23. Batata rústica com alecrim",
        ingredients: [
          "1kg de batata pequena cozida",
          "Ramos de alecrim fresco",
          "Alho com casca amassado",
          "Sal grosso e azeite",
        ],
        instructions: [
          "Corte as batatas cozidas ao meio;",
          "Aqueça o azeite no disco, adicione o alho e o alecrim;",
          "Coloque as batatas com o lado cortado para baixo;",
          "Deixe dourar bem, salpique sal grosso e sirva.",
        ],
      },
      {
        id: "legumes-grelhados",
        title: "24. Legumes grelhados",
        ingredients: [
          "Abobrinha, berinjela, pimentões coloridos, cebola roxa",
          "Azeite, sal, pimenta e ervas finas",
        ],
        instructions: [
          "Corte os legumes em fatias grossas;",
          "Regue o disco com azeite;",
          "Grelhe os legumes até ficarem macios e com marcas de grelha;",
          "Tempere com sal, pimenta e ervas.",
        ],
      },
      {
        id: "ovo-frito-linguca",
        title: "25. Ovo frito com linguiça e tomate",
        ingredients: [
          "4 ovos",
          "2 gomos de linguiça fatiada",
          "2 tomates em rodelas",
          "Sal, orégano e azeite",
        ],
        instructions: [
          "Frite a linguiça no disco;",
          "Adicione o tomate e grelhe;",
          "Abra espaço no centro e quebre os ovos;",
          "Tempere com sal e orégano e cozinhe até o ponto desejado.",
        ],
      },
      {
        id: "frango-quiabo",
        title: "26. Frango com quiabo",
        ingredients: [
          "1kg de coxinha da asa de frango",
          "300g de quiabo picado",
          "Cebola, alho, tomate",
          "Cheiro-verde e açafrão",
        ],
        instructions: [
          "Doure o frango no disco com açafrão;",
          "Adicione os temperos e refogue;",
          "Junte o quiabo e um pouco de água;",
          "Cozinhe até o frango e o quiabo ficarem macios.",
        ],
      },
      {
        id: "pao-com-alho-linguica",
        title: "27. Pão com alho e linguiça",
        ingredients: [
          "Pão francês",
          "Linguiça toscana sem pele",
          "Requeijão, muçarela e cheiro-verde",
        ],
        instructions: [
          "Misture a linguiça, requeijão e cheiro-verde;",
          "Passe a mistura no pão e cubra com muçarela;",
          "Leve ao disco (na borda, com fogo baixo) para gratinar.",
        ],
      },
      {
        id: "peixe-na-telha-adaptado",
        title: "28. Peixe na telha (versão disco)",
        ingredients: [
          "1 peixe inteiro (tilápia, tainha)",
          "Temperos (limão, sal, pimenta)",
          "Farofa de banana para acompanhar",
        ],
        instructions: [
          "Tempere o peixe e coloque-o no centro do disco quente;",
          "Vá virando e regando com azeite;",
          "Asse até a pele ficar crocante e a carne macia.",
        ],
      },
      {
        id: "kafta-no-disco",
        title: "29. Kafta no disco",
        ingredients: [
          "1kg de carne moída",
          "1 cebola picada",
          "Hortelã e salsinha picada",
          "Sal, pimenta síria",
        ],
        instructions: [
          "Misture todos os ingredientes;",
          "Molde as kaftas (formato de quibe);",
          "Grelhe no disco quente com azeite até dourar.",
        ],
      },
      {
        id: "bife-ancho-chimichurri",
        title: "30. Bife ancho com chimichurri",
        ingredients: [
          "4 bifes de ancho (2 dedos de espessura)",
          "Sal de parrilla",
          "Molho chimichurri fresco",
        ],
        instructions: [
          "Aqueça bem o disco;",
          "Sele os bifes por 3-4 minutos de cada lado;",
          "Tempere com sal de parrilla;",
          "Fatie e sirva regado com chimichurri.",
        ],
      },
      {
        id: "polenta-frita-ragu",
        title: "31. Polenta frita com ragu de linguiça",
        ingredients: [
            "500g de polenta cozida e firme",
            "300g de linguiça calabresa moída",
            "1 lata de tomate pelado",
            "Cebola, alho e manjericão",
            "Queijo parmesão ralado",
        ],
        instructions: [
            "Corte a polenta em fatias e grelhe no disco com azeite até dourar dos dois lados. Reserve.",
            "No mesmo disco, refogue a linguiça com cebola e alho.",
            "Adicione o tomate pelado e o manjericão, cozinhe até o molho engrossar.",
            "Sirva o ragu sobre a polenta frita, com parmesão por cima.",
        ],
      },
      {
        id: "cebola-caramelizada-bacon",
        title: "32. Anéis de cebola com bacon",
        ingredients: [
            "2 cebolas grandes cortadas em anéis grossos",
            "10 fatias de bacon",
            "Azeite",
        ],
        instructions: [
            "Enrole cada anel de cebola com uma fatia de bacon.",
            "Prenda com um palito, se necessário.",
            "Aqueça o disco com um fio de azeite.",
            "Frite os anéis de cebola até o bacon ficar crocante e a cebola macia.",
            "Sirva como petisco.",
        ],
      },
      {
        id: "maminha-na-manteiga",
        title: "33. Maminha na manteiga de alho",
        ingredients: [
            "1 peça de maminha (aprox. 1kg)",
            "100g de manteiga",
            "4 dentes de alho picados",
            "Sal grosso e alecrim",
        ],
        instructions: [
            "Tempere a maminha com sal grosso.",
            "Sele a peça inteira no disco quente, de todos os lados.",
            "Em uma panela pequena, derreta a manteiga com o alho e o alecrim.",
            "Fatie a maminha e retorne ao disco.",
            "Regue com a manteiga de alho e sirva imediatamente.",
        ],
      },
      {
        id: "provoleta-com-tomate",
        title: "34. Provoleta com tomate e orégano",
        ingredients: [
            "1 fatia grossa de queijo provolone (2-3 cm)",
            "1 tomate em rodelas finas",
            "Orégano a gosto",
            "Azeite",
        ],
        instructions: [
            "Coloque o provolone no centro do disco quente (fogo baixo).",
            "Quando começar a derreter, coloque as rodelas de tomate por cima.",
            "Regue com azeite e salpique orégano.",
            "Sirva com pão, assim que o queijo estiver bem derretido.",
        ],
      },
      {
        id: "matambre-recheado",
        title: "35. Matambre recheado (versão rápida)",
        ingredients: [
            "1 peça de matambre fina",
            "Linguiça calabresa, cenoura em tiras, bacon",
            "Sal, pimenta e barbante para amarrar",
        ],
        instructions: [
            "Abra o matambre, tempere com sal e pimenta.",
            "Recheie com a linguiça, cenoura e bacon.",
            "Enrole como um rocambole e amarre bem.",
            "Sele no disco quente e depois cozinhe na pressão por 40 min.",
            "Volte ao disco para dourar antes de fatiar.",
        ],
      },
      {
        id: "bife-a-cavalo",
        title: "36. Bife a cavalo no disco",
        ingredients: [
            "4 bifes de contrafilé",
            "4 ovos",
            "Alho frito, sal e pimenta",
            "Óleo",
        ],
        instructions: [
            "Tempere os bifes com sal e pimenta.",
            "Frite os bifes no disco quente até o ponto desejado.",
            "Empurre os bifes para a borda.",
            "No centro, frite os ovos com a gema mole.",
            "Coloque um ovo sobre cada bife e salpique alho frito.",
        ],
      },
      {
        id: "cupim-casqueirado",
        title: "37. Cupim casqueirado",
        ingredients: [
            "1 peça de cupim cozido na pressão e desfiado grosseiramente",
            "Manteiga de garrafa",
            "Cebola fatiada",
            "Sal e cheiro-verde",
        ],
        instructions: [
            "Aqueça a manteiga de garrafa no disco.",
            "Jogue o cupim desfiado e frite até formar uma casquinha crocante (casquear).",
            "Adicione a cebola e refogue.",
            "Acerte o sal e finalize com cheiro-verde.",
            "Sirva com mandioca cozida.",
        ],
      },
      {
        id: "pernil-fatiado-com-cebola",
        title: "38. Pernil fatiado com cebola",
        ingredients: [
            "800g de pernil em bifes finos",
            "Suco de 2 limões",
            "Sal, pimenta e alho a gosto",
            "2 cebolas em rodelas",
        ],
        instructions: [
            "Tempere os bifes de pernil com limão, sal, pimenta e alho.",
            "Grelhe os bifes no disco quente.",
            "Quando estiverem dourados, adicione a cebola e refogue junto.",
            "Sirva em pães ou como prato principal.",
        ],
      },
      {
        id: "queijo-coalho-melaco",
        title: "39. Queijo coalho com melaço",
        ingredients: [
            "1 pacote de queijo coalho em espetos",
            "Melaço de cana a gosto",
        ],
        instructions: [
            "Retire o queijo dos espetos.",
            "Grelhe os pedaços de queijo no disco quente até dourar de todos os lados.",
            "Sirva imediatamente regado com melaço de cana.",
        ],
      },
      {
        id: "tirinhas-de-frango-gergilim",
        title: "40. Tirinhas de frango com gergelim",
        ingredients: [
            "500g de filé de frango em tiras",
            "Molho shoyu, gengibre ralado",
            "Óleo de gergelim",
            "Gergelim torrado para finalizar",
        ],
        instructions: [
            "Tempere o frango com shoyu e gengibre.",
            "Aqueça o óleo de gergelim no disco e salteie o frango.",
            "Cozinhe até dourar e o molho reduzir.",
            "Salpique gergelim torrado antes de servir.",
        ],
      },
      {
        id: "pancetta-pururuca",
        title: "41. Pancetta à pururuca",
        ingredients: [
            "1kg de pancetta (barriga de porco) em tiras",
            "Sal, pimenta, cachaça e suco de limão",
        ],
        instructions: [
            "Tempere a pancetta e deixe marinar por 1 hora.",
            "Leve ao disco com a pele para baixo em fogo médio.",
            "Vá virando até a pele ficar bem crocante (pururuca).",
            "Corte em pedaços menores e sirva com limão.",
        ],
      },
      {
        id: "cogumelos-salteados",
        title: "42. Mix de cogumelos salteados",
        ingredients: [
            "500g de cogumelos variados (paris, shitake, shimeji)",
            "Manteiga, alho picado, salsinha",
            "Vinho branco seco (opcional)",
        ],
        instructions: [
            "Derreta a manteiga no disco e doure o alho.",
            "Adicione os cogumelos e salteie em fogo alto.",
            "Se desejar, deglaceie com um pouco de vinho branco.",
            "Cozinhe até secar o líquido. Finalize com salsinha.",
        ],
      },
      {
        id: "virado-a-paulista-disco",
        title: "43. Virado à Paulista (versão disco)",
        ingredients: [
            "4 bistecas de porco",
            "1 linguiça frita",
            "1 ovo frito por pessoa",
            "Tutu de feijão, couve refogada e banana à milanesa para servir",
        ],
        instructions: [
            "Frite as bistecas e a linguiça no disco.",
            "Empurre para a borda e frite os ovos no centro.",
            "Monte o prato com o tutu, a couve e a banana já prontos.",
        ],
      },
      {
        id: "salsichao-com-queijo",
        title: "44. Salsichão com queijo e pimentão",
        ingredients: [
            "4 salsichões (tipo bock)",
            "1 pimentão verde em tiras",
            "1 cebola em tiras",
            "150g de queijo muçarela em cubos",
        ],
        instructions: [
            "Frite os salsichões no disco até dourarem.",
            "Adicione a cebola e o pimentão e refogue.",
            "Faça um corte nos salsichões e recheie com o queijo.",
            "Deixe no disco até o queijo derreter.",
        ],
      },
      {
        id: "carne-de-panela-rapida",
        title: "45. Carne de panela rápida no disco",
        ingredients: [
            "800g de acém ou paleta em cubos",
            "Cebola, alho, tomate, cenoura e batata",
            "Molho de tomate e cheiro-verde",
        ],
        instructions: [
            "Sele a carne no disco bem quente.",
            "Adicione os temperos e refogue.",
            "Junte o molho e um pouco de água. Cozinhe com a tampa.",
            "Quando a carne estiver macia, adicione a batata e a cenoura.",
            "Cozinhe até os legumes ficarem macios.",
        ],
      },
      {
        id: "abobrinha-recheada",
        title: "46. Abobrinha recheada com carne moída",
        ingredients: [
            "3 abobrinhas cortadas ao meio",
            "300g de carne moída refogada",
            "Queijo parmesão ralado",
        ],
        instructions: [
            "Retire o miolo das abobrinhas.",
            "Grelhe-as no disco dos dois lados.",
            "Recheie com a carne moída, cubra com parmesão.",
            "Deixe no disco com tampa para o queijo gratinar.",
        ],
      },
      {
        id: "caldo-de-mocoto-finalizado",
        title: "47. Finalização de Caldo de Mocotó",
        ingredients: [
            "Caldo de mocotó já pronto",
            "Ovos de codorna cozidos",
            "Cheiro-verde e pimenta",
        ],
        instructions: [
            "Aqueça o caldo de mocotó no disco.",
            "Quando ferver, adicione os ovos de codorna.",
            "Sirva em cumbucas, finalizado com cheiro-verde e pimenta.",
        ],
      },
      {
        id: "pancakes-de-bacon",
        title: "48. Pancakes americanos com bacon",
        ingredients: [
            "Massa de pancake",
            "8 fatias de bacon",
            "Mel ou maple syrup para servir",
        ],
        instructions: [
            "Frite o bacon no disco até ficar crocante. Reserve.",
            "Limpe o excesso de gordura do disco.",
            "Despeje porções de massa de pancake no disco quente.",
            "Vire quando começarem a borbulhar.",
            "Sirva os pancakes com o bacon por cima e regados com mel.",
        ],
      },
      {
        id: "sanduiche-de-mortadela",
        title: "49. Sanduíche de mortadela do Mercadão",
        ingredients: [
            "200g de mortadela fatiada fina",
            "Pão francês",
            "Queijo prato",
        ],
        instructions: [
            "Aqueça as fatias de mortadela no disco.",
            "Monte uma pilha generosa de mortadela sobre o pão.",
            "Coloque o queijo por cima e deixe derreter no calor.",
            "Feche o pão e sirva quente.",
        ],
      },
      {
        id: "alcatra-com-gorgonzola",
        title: "50. Iscas de alcatra ao molho gorgonzola",
        ingredients: [
            "600g de alcatra em iscas",
            "150g de queijo gorgonzola",
            "1 caixa de creme de leite",
            "Sal e pimenta do reino",
        ],
        instructions: [
            "Sele as iscas de alcatra no disco quente.",
            "Tempere com sal e pimenta.",
            "Abaixe o fogo, adicione o gorgonzola e o creme de leite.",
            "Mexa até o queijo derreter e formar um molho cremoso.",
        ],
      },
       {
        id: "sobrecoxa-desossada-com-limao",
        title: "51. Sobrecoxa desossada com limão",
        ingredients: [
            "800g de sobrecoxa de frango desossada",
            "Suco de 3 limões",
            "Sal, alho e ervas finas",
            "Azeite",
        ],
        instructions: [
            "Tempere o frango com limão, sal, alho e ervas.",
            "Deixe marinar por 30 minutos.",
            "Aqueça o disco com azeite e grelhe as sobrecoxas.",
            "Vire para dourar dos dois lados, regando com a marinada.",
        ],
      },
      {
        id: "joelho-de-porco-pururuca",
        title: "52. Joelho de porco à pururuca",
        ingredients: [
            "1 joelho de porco pré-cozido",
            "Óleo para fritar",
            "Sal e limão",
        ],
        instructions: [
            "Seque bem a pele do joelho de porco.",
            "Aqueça bastante óleo no disco (cuidado para não espirrar).",
            "Coloque o joelho no óleo quente com a pele para baixo.",
            "Vá virando até a pele pururucar por completo.",
            "Sirva com limão e mostarda.",
        ],
      },
      {
        id: "tofu-grelhado-com-legumes",
        title: "53. Tofu grelhado com legumes asiáticos",
        ingredients: [
            "400g de tofu firme",
            "Brócolis, acelga, cenoura em tiras",
            "Molho shoyu, óleo de gergelim, gengibre",
        ],
        instructions: [
            "Pressione o tofu para retirar o excesso de água e corte em fatias.",
            "Grelhe o tofu no disco com um pouco de óleo.",
            "Adicione os legumes e salteie rapidamente.",
            "Regue com shoyu, gengibre e óleo de gergelim. Sirva.",
        ],
      },
      {
        id: "file-mignon-medalhao",
        title: "54. Medalhão de filé mignon com bacon",
        ingredients: [
            "4 medalhões de filé mignon (altos)",
            "4 fatias de bacon",
            "Sal e pimenta-do-reino",
            "Manteiga",
        ],
        instructions: [
            "Enrole cada medalhão com uma fatia de bacon e prenda com um palito.",
            "Tempere com sal e pimenta.",
            "Aqueça o disco com manteiga e sele os medalhões de todos os lados.",
            "Cozinhe até o ponto desejado.",
        ],
      },
      {
        id: "milho-cozido-na-manteiga",
        title: "55. Milho cozido na manteiga de ervas",
        ingredients: [
            "4 espigas de milho cozidas",
            "Manteiga, salsinha, cebolinha, sal",
        ],
        instructions: [
            "Misture a manteiga com as ervas e o sal.",
            "Passe a manteiga temperada nas espigas de milho.",
            "Leve ao disco quente para dourar, virando sempre.",
            "Sirva quente.",
        ],
      },
      {
        id: "linguinha-flambada",
        title: "56. Linguicinha flambada na cachaça",
        ingredients: [
            "500g de linguiça fina",
            "1 dose de cachaça",
            "1 cebola em rodelas",
        ],
        instructions: [
            "Frite a linguiça no disco.",
            "Adicione a cebola e refogue.",
            "Com cuidado, despeje a cachaça e incline o disco para flambar.",
            "Espere o fogo apagar e sirva.",
        ],
      },
      {
        id: "berinjela-a-parmegiana",
        title: "57. Berinjela à parmegiana no disco",
        ingredients: [
            "2 berinjelas em fatias",
            "Molho de tomate",
            "Queijo muçarela e parmesão",
            "Sal e orégano",
        ],
        instructions: [
            "Grelhe as fatias de berinjela no disco com azeite.",
            "Monte camadas no próprio disco: berinjela, molho, queijo.",
            "Repita as camadas, finalize com parmesão e orégano.",
            "Tampe para o queijo derreter.",
        ],
      },
      {
        id: "picanha-invertida-queijo",
        title: "58. Picanha invertida com queijo",
        ingredients: [
            "1 peça de picanha (com capa de gordura)",
            "Queijo coalho em cubos, alho frito, cheiro-verde",
            "Sal grosso",
        ],
        instructions: [
            "Faça um corte na picanha para criar uma bolsa.",
            "Vire a gordura para dentro (inverta).",
            "Recheie com o queijo, alho e cheiro-verde.",
            "Sele no disco quente e depois leve à churrasqueira ou forno para finalizar.",
        ],
      },
      {
        id: "churrasco-grego-no-disco",
        title: "59. Churrasco grego no disco",
        ingredients: [
            "Fatias finas de carne (alcatra, coxão mole)",
            "Pão sírio ou francês",
            "Vinagrete e molho de alho",
        ],
        instructions: [
            "Tempere e empilhe as fatias de carne num espeto grande (se tiver).",
            "Gire o espeto sobre o disco ou simplesmente frite as fatias direto no disco.",
            "Fatie a carne finamente e sirva no pão com os molhos.",
        ],
      },
      {
        id: "risoto-finalizado-disco",
        title: "60. Finalização de risoto no disco",
        ingredients: [
            "Risoto (qualquer sabor) pré-pronto",
            "Queijo parmesão",
            "Manteiga",
        ],
        instructions: [
            "Aqueça o risoto no disco com um pouco de caldo.",
            "Finalize com manteiga e parmesão (mantecatura).",
            "O disco quente ajuda a manter a cremosidade e a temperatura.",
        ],
      },
      {
        id: "hamburguer-artesanal",
        title: "61. Hambúrguer artesanal com queijo",
        ingredients: [
            "4 hambúrgueres artesanais (180g cada)",
            "4 fatias de queijo cheddar",
            "Pão de hambúrguer, alface, tomate, cebola roxa",
        ],
        instructions: [
            "Aqueça o disco e sele os pães com manteiga. Reserve.",
            "Grelhe os hambúrgueres até o ponto desejado, temperando com sal e pimenta.",
            "Nos últimos minutos, coloque o queijo sobre os hambúrgueres para derreter.",
            "Monte o lanche e sirva.",
        ],
      },
      {
        id: "dobradinha-finalizada-disco",
        title: "62. Dobradinha finalizada no disco",
        ingredients: [
            "Dobradinha já cozida e temperada",
            "Linguiça calabresa em rodelas",
            "Bacon em cubos",
            "Cheiro-verde",
        ],
        instructions: [
            "No disco, frite o bacon e a calabresa.",
            "Adicione a dobradinha já pronta e aqueça bem.",
            "Deixe o caldo apurar um pouco.",
            "Finalize com cheiro-verde e sirva com arroz branco.",
        ],
      },
      {
        id: "bisteca-fiorentina",
        title: "63. Bisteca Fiorentina",
        ingredients: [
            "1 bisteca fiorentina (T-bone) de 3-4 dedos de altura",
            "Sal grosso, pimenta do reino moída na hora",
            "Azeite e um ramo de alecrim",
        ],
        instructions: [
            "Deixe a carne atingir a temperatura ambiente.",
            "Aqueça muito bem o disco de arado.",
            "Coloque a bisteca no disco e sele por 5-7 minutos de cada lado.",
            "Na lateral, coloque o ramo de alecrim com azeite para aromatizar.",
            "Retire, tempere com sal e pimenta e deixe descansar antes de fatiar.",
        ],
      },
      {
        id: "ovos-rancheiros",
        title: "64. Ovos Rancheiros",
        ingredients: [
            "4 ovos",
            "1 lata de tomate pelado picado",
            "1 cebola picada",
            "1 pimenta jalapeño fatiada (opcional)",
            "Coentro picado, sal, cominho",
        ],
        instructions: [
            "Refogue a cebola e a pimenta no disco.",
            "Adicione o tomate, sal e cominho, e cozinhe por 5 minutos.",
            "Abra espaços no molho e quebre os ovos.",
            "Tampe e cozinhe até as claras firmarem e as gemas ficarem moles.",
            "Salpique coentro e sirva com tortillas ou pão.",
        ],
      },
      {
        id: "couve-flor-inteira-assada",
        title: "65. Couve-flor inteira assada",
        ingredients: [
            "1 cabeça de couve-flor",
            "Azeite, páprica defumada, alho em pó, sal",
            "Molho de iogurte para servir",
        ],
        instructions: [
            "Cozinhe a couve-flor em água fervente por 5 minutos. Escorra bem.",
            "Besunte toda a couve-flor com uma mistura de azeite e temperos.",
            "Coloque no disco em fogo baixo e tampe.",
            "Vire ocasionalmente, até ficar dourada e macia por dentro (aprox. 30-40 min).",
        ],
      },
      {
        id: "sardinha-na-brasa-disco",
        title: "66. Sardinha na brasa (no disco)",
        ingredients: [
            "1kg de sardinhas frescas e limpas",
            "Sal grosso",
            "Azeite e limão para servir",
        ],
        instructions: [
            "Salpique sal grosso nas sardinhas.",
            "Aqueça bem o disco (sem óleo).",
            "Grelhe as sardinhas por 3-4 minutos de cada lado, até a pele ficar crocante.",
            "Sirva imediatamente com azeite e limão.",
        ],
      },
      {
        id: "tapioca-disco",
        title: "67. Tapioca gigante de disco",
        ingredients: [
            "Massa pronta para tapioca",
            "Recheio a gosto (carne seca com queijo, frango com catupiry, etc.)",
            "Manteiga de garrafa",
        ],
        instructions: [
            "Peneire a massa de tapioca sobre todo o disco quente (fogo baixo).",
            "Quando a massa se unir, espalhe o recheio sobre metade do disco.",
            "Regue com manteiga de garrafa e dobre a tapioca.",
            "Sirva cortada em pedaços.",
        ],
      },
      {
        id: "pera-grelhada-com-gorgonzola",
        title: "68. Pera grelhada com gorgonzola e mel",
        ingredients: [
            "3 peras firmes cortadas ao meio",
            "100g de queijo gorgonzola esfarelado",
            "Mel a gosto",
            "Nozes picadas",
        ],
        instructions: [
            "Grelhe as peras no disco com a parte cortada para baixo, até caramelizar.",
            "Vire as peras e preencha a cavidade com o queijo gorgonzola.",
            "Tampe por alguns minutos para o queijo derreter.",
            "Retire do disco, regue com mel e salpique as nozes.",
        ],
      },
      {
        id: "feijoada-finalizada-disco",
        title: "69. Feijoada finalizada no disco",
        ingredients: [
            "Restos da feijoada do dia anterior",
            "Farinha de mandioca",
            "Couve fatiada fina",
            "Torresmo e laranja para acompanhar",
        ],
        instructions: [
            "Aqueça a feijoada no disco.",
            "Empurre os sólidos para a borda e, no centro, faça um pirão com o caldo e farinha.",
            "Em outra parte do disco, refogue a couve rapidamente.",
            "Sirva tudo junto, com torresmo e fatias de laranja.",
        ],
      },
      {
        id: "crepe-suiço-disco",
        title: "70. Crepe Suíço no disco",
        ingredients: [
            "Massa de crepe",
            "Recheios variados (queijo, presunto, chocolate, doce de leite)",
        ],
        instructions: [
            "Unte o disco com manteiga.",
            "Despeje uma concha de massa e espalhe para formar um disco fino.",
            "Quando a borda soltar, adicione o recheio e dobre o crepe.",
            "Deixe dourar e sirva.",
        ],
      },
       {
        id: "barreado-rapido",
        title: "71. Barreado rápido no disco",
        ingredients: [
          "1kg de carne bovina (músculo, paleta) cozida na pressão e desfiada",
          "Caldo do cozimento da carne",
          "Farinha de mandioca",
          "Banana e cheiro-verde para servir",
        ],
        instructions: [
          "Aqueça a carne desfiada com seu caldo no disco.",
          "Quando ferver, adicione farinha de mandioca aos poucos, mexendo bem para fazer um pirão.",
          "O ponto é de um creme bem espesso.",
          "Sirva com banana em rodelas e cheiro-verde.",
        ],
      },
      {
        id: "porco-a-paraguaia",
        title: "72. Porco à Paraguaia (leitoa no disco)",
        ingredients: [
          "1 leitoa pequena em pedaços (ou pernil)",
          "Tempero completo (alho, sal, pimenta, cheiro-verde)",
          "Banha de porco",
        ],
        instructions: [
          "Tempere a carne de porco e deixe marinar por algumas horas.",
          "Cozinhe na pressão até ficar bem macia.",
          "Aqueça a banha no disco e frite os pedaços de porco até dourarem e a pele ficar crocante.",
          "Sirva com mandioca.",
        ],
      },
      {
        id: "camarao-na-moranga-disco",
        title: "73. Camarão na moranga (versão disco)",
        ingredients: [
          "1 abóbora moranga cozida e sem sementes",
          "800g de camarão refogado com tomate e cebola",
          "Requeijão cremoso",
          "Queijo ralado",
        ],
        instructions: [
          "Amasse um pouco da polpa da moranga e misture com o camarão refogado e requeijão.",
          "Recheie a moranga com essa mistura.",
          "Coloque a moranga no centro do disco (fogo baixo), salpique queijo ralado e tampe.",
          "Deixe até o recheio aquecer bem e o queijo gratinar.",
        ],
      },
      {
        id: "escondidinho-de-carne-seca",
        title: "74. Escondidinho de carne seca",
        ingredients: [
          "500g de carne seca desfiada e refogada",
          "1kg de purê de mandioca (aipim)",
          "Queijo coalho ralado",
          "Manteiga de garrafa",
        ],
        instructions: [
          "Espalhe a carne seca no fundo do disco.",
          "Cubra com o purê de mandioca.",
          "Salpique o queijo coalho ralado por cima.",
          "Regue com manteiga de garrafa e leve ao fogo baixo, tampado, para gratinar.",
        ],
      },
      {
        id: "batata-doce-grelhada-canela",
        title: "75. Batata doce grelhada com canela",
        ingredients: [
          "3 batatas doces grandes cozidas e em rodelas grossas",
          "Manteiga",
          "Açúcar e canela em pó",
        ],
        instructions: [
          "Derreta a manteiga no disco.",
          "Grelhe as rodelas de batata doce dos dois lados.",
          "Salpique a mistura de açúcar e canela por cima.",
          "Deixe caramelizar levemente e sirva.",
        ],
      },
      {
        id: "frango-xadrez-rapido",
        title: "76. Frango xadrez rápido",
        ingredients: [
          "500g de frango em cubos",
          "Pimentões coloridos e cebola em cubos grandes",
          "Amendoim torrado",
          "Molho shoyu e amido de milho",
        ],
        instructions: [
          "Frite o frango no disco. Reserve.",
          "Salteie a cebola e os pimentões.",
          "Volte o frango para o disco. Adicione shoyu e o amido dissolvido em água.",
          "Cozinhe até engrossar. Finalize com amendoim.",
        ],
      },
      {
        id: "farofa-de-banana",
        title: "77. Farofa de banana da terra",
        ingredients: [
          "3 bananas da terra em rodelas",
          "100g de bacon em cubos",
          "1 cebola picada",
          "Farinha de milho flocada (biju)",
          "Manteiga",
        ],
        instructions: [
          "Frite o bacon no disco. Reserve.",
          "Na gordura do bacon, doure a banana e a cebola. Reserve.",
          "No mesmo disco, torre a farinha com um pouco de manteiga.",
          "Misture todos os ingredientes e sirva.",
        ],
      },
      {
        id: "pizza-de-disco",
        title: "78. Pizza de disco",
        ingredients: [
          "Massa de pizza pré-assada (ou massa de pastel grande)",
          "Molho de tomate, queijo muçarela",
          "Recheio a gosto (calabresa, frango, milho)",
          "Orégano",
        ],
        instructions: [
          "Coloque a massa no disco quente (fogo baixo).",
          "Espalhe o molho, o queijo e o recheio.",
          "Salpique orégano e tampe.",
          "Asse até o queijo derreter e a massa ficar crocante por baixo.",
        ],
      },
      {
        id: "bruschetta-no-disco",
        title: "79. Bruschetta no disco",
        ingredients: [
          "Fatias de pão italiano",
          "Tomate picado sem sementes",
          "Alho, manjericão fresco, azeite",
          "Sal e pimenta",
        ],
        instructions: [
          "Toste as fatias de pão no disco.",
          "Esfregue um dente de alho em cada fatia tostada.",
          "Misture o tomate com manjericão, sal, pimenta e azeite.",
          "Coloque a mistura sobre as fatias de pão e sirva.",
        ],
      },
      {
        id: "costela-com-cebola-caramelizada",
        title: "80. Costela desfiada com cebola caramelizada",
        ingredients: [
          "1kg de costela bovina cozida e desfiada",
          "3 cebolas grandes fatiadas",
          "2 colheres de sopa de açúcar mascavo",
          "Manteiga",
        ],
        instructions: [
          "Derreta a manteiga no disco e adicione a cebola. Cozinhe em fogo baixo.",
          "Quando a cebola estiver macia, adicione o açúcar e deixe caramelizar.",
          "Adicione a costela desfiada e misture bem.",
          "Aqueça tudo e sirva em pães ou com polenta.",
        ],
      },
      {
        id: "torresmo-de-rolo",
        title: "81. Torresmo de rolo no disco",
        ingredients: [
          "1 manta de pancetta (aprox. 1.5kg)",
          "Sal, pimenta, limão e cachaça",
          "Barbante para amarrar",
        ],
        instructions: [
          "Tempere a pancetta e enrole firmemente, amarrando com barbante.",
          "Cozinhe na pressão por 30 minutos.",
          "Retire da pressão, seque bem e leve ao disco com óleo quente para pururucar.",
          "Fatie em rodelas e sirva.",
        ],
      },
      {
        id: "nhoque-frito",
        title: "82. Nhoque frito ao sugo",
        ingredients: [
          "500g de nhoque cozido",
          "Molho de tomate caseiro",
          "Folhas de manjericão",
          "Queijo parmesão ralado",
        ],
        instructions: [
          "Aqueça óleo no disco e frite o nhoque cozido até dourar.",
          "Escorra o excesso de óleo.",
          "Regue com o molho de tomate quente.",
          "Finalize com folhas de manjericão e parmesão.",
        ],
      },
      {
        id: "ratatouille-caipira",
        title: "83. Ratatouille Caipira",
        ingredients: [
          "1 abobrinha, 1 berinjela, 2 tomates, 1 cebola (todos em rodelas)",
          "Maxixe e quiabo a gosto (opcional)",
          "Azeite, sal, pimenta e alecrim",
        ],
        instructions: [
          "Aqueça o azeite no disco.",
          "Disponha os legumes em rodelas, intercalando-os, do centro para as bordas.",
          "Tempere com sal, pimenta e alecrim.",
          "Regue com mais azeite, tampe e cozinhe em fogo baixo até ficarem macios.",
        ],
      },
      {
        id: "pepino-refogado-carne",
        title: "84. Bucho ou Pepino do Mar refogado",
        ingredients: [
          "1kg de bucho (ou dobradinha) limpo e cozido",
          "Linguiça paio em rodelas",
          "Cebola, pimentão, tomate, cheiro-verde",
        ],
        instructions: [
          "Frite a linguiça no disco.",
          "Adicione os temperos e refogue bem.",
          "Junte o bucho cozido e um pouco do caldo do cozimento.",
          "Deixe apurar e sirva com arroz.",
        ],
      },
      {
        id: "sarapatel-no-disco",
        title: "85. Sarapatel no disco",
        ingredients: [
          "1kg de miúdos de porco (sarapatel) cozido e picado",
          "Sangue cozido e esfarelado",
          "Hortelã, pimenta, cominho, cebola, tomate",
        ],
        instructions: [
          "Refogue os temperos no disco com um pouco de banha.",
          "Adicione o sarapatel e refogue mais.",
          "Junte o sangue e um pouco de caldo.",
          "Cozinhe até o caldo engrossar. Sirva com farinha ou arroz.",
        ],
      },
      {
        id: "churrasco-de-chao-finalizacao",
        title: "86. Finalização de Churrasco de Chão",
        ingredients: [
          "Carnes de um churrasco de chão (costela, cordeiro)",
          "Mandioca cozida",
          "Vinagrete",
        ],
        instructions: [
          "Desfie ou pique as carnes que sobraram do churrasco.",
          "Leve ao disco quente com um pouco de manteiga para reaquecer e dourar.",
          "Sirva com mandioca frita no mesmo disco e vinagrete.",
        ],
      },
      {
        id: "pao-de-queijo-com-linguica",
        title: "87. Pão de queijo com linguiça na chapa",
        ingredients: [
          "Pães de queijo",
          "Linguiça toscana frita e esfarelada",
          "Requeijão cremoso",
        ],
        instructions: [
          "Corte os pães de queijo ao meio.",
          "Passe requeijão nas metades.",
          "Recheie com a linguiça.",
          "Pressione na chapa quente do disco até dourar.",
        ],
      },
      {
        id: "chocolate-derretido-frutas",
        title: "88. Fondue de chocolate com frutas",
        ingredients: [
          "2 barras de chocolate meio amargo picado",
          "1 caixa de creme de leite",
          "Frutas picadas (morango, uva, banana, kiwi)",
        ],
        instructions: [
          "No disco em fogo muito baixo (ou apenas no calor da brasa), derreta o chocolate.",
          "Adicione o creme de leite e mexa até formar um creme liso.",
          "Mantenha no calor (sem ferver).",
          "Sirva espetando as frutas e mergulhando no chocolate.",
        ],
      },
      {
        id: "banana-caramelizada-sorvete",
        title: "89. Banana caramelizada com sorvete",
        ingredients: [
          "4 bananas nanicas",
          "Açúcar, canela",
          "Manteiga",
          "Sorvete de creme para servir",
        ],
        instructions: [
          "Derreta a manteiga no disco.",
          "Corte as bananas ao meio no comprimento.",
          "Polvilhe açúcar e canela e coloque no disco para dourar e caramelizar.",
          "Sirva quente com uma bola de sorvete de creme.",
        ],
      },
      {
        id: "quebra-queixo-disco",
        title: "90. Quebra-queixo no disco",
        ingredients: [
          "500g de coco fresco ralado",
          "500g de açúcar",
          "1 copo de água",
        ],
        instructions: [
          "Leve o açúcar e a água ao disco em fogo médio.",
          "Quando formar uma calda, adicione o coco ralado.",
          "Mexa sem parar até começar a soltar do fundo do disco.",
          "Despeje em uma superfície untada e deixe esfriar antes de cortar.",
        ],
      },
      {
        id: "arroz-doce-cremoso",
        title: "91. Arroz doce cremoso no disco",
        ingredients: [
            "1 xícara de arroz",
            "1 litro de leite",
            "1 lata de leite condensado",
            "Canela em pau e cravo a gosto",
            "Canela em pó para polvilhar"
        ],
        instructions: [
            "Cozinhe o arroz no disco com água até ficar macio.",
            "Adicione o leite, o leite condensado, a canela em pau e o cravo.",
            "Cozinhe em fogo baixo, mexendo sempre, até ficar bem cremoso.",
            "Sirva quente ou frio, polvilhado com canela em pó."
        ]
      },
      {
          id: "mandioca-frita-com-bacon",
          title: "92. Mandioca frita com bacon",
          ingredients: [
              "1kg de mandioca cozida 'al dente'",
              "200g de bacon em cubos",
              "Óleo para fritar",
              "Sal e cheiro-verde a gosto"
          ],
          instructions: [
              "Aqueça o óleo no disco e frite a mandioca até dourar. Reserve.",
              "No mesmo disco, frite o bacon até ficar crocante.",
              "Misture a mandioca frita com o bacon.",
              "Tempere com sal e finalize com cheiro-verde."
          ]
      },
      {
          id: "iscas-de-peixe-empanadas",
          title: "93. Iscas de peixe empanadas",
          ingredients: [
              "800g de filé de tilápia em tiras",
              "Limão, sal e pimenta do reino",
              "Farinha de trigo e fubá para empanar",
              "Óleo para fritar"
          ],
          instructions: [
              "Tempere as iscas de peixe com limão, sal e pimenta.",
              "Passe as iscas na mistura de farinha de trigo e fubá.",
              "Frite no disco em óleo quente até ficarem douradas e crocantes.",
              "Sirva com molho tártaro."
          ]
      },
      {
          id: "bife-de-chorizo-com-batata",
          title: "94. Bife de chorizo com batata bolinha",
          ingredients: [
              "4 bifes de chorizo",
              "500g de batata bolinha cozida",
              "Sal grosso, pimenta e alecrim",
              "Azeite"
          ],
          instructions: [
              "Tempere os bifes com sal grosso e pimenta.",
              "Grelhe os bifes no disco quente até o ponto desejado.",
              "Na lateral do disco, salteie as batatas cozidas com azeite e alecrim.",
              "Sirva o bife com as batatas douradas."
          ]
      },
      {
          id: "farofa-de-ovos-com-cenoura",
          title: "95. Farofa de ovos com cenoura",
          ingredients: [
              "4 ovos",
              "1 cenoura grande ralada",
              "1 cebola picada",
              "Manteiga",
              "Farinha de mandioca",
              "Sal e cheiro-verde"
          ],
          instructions: [
              "Derreta a manteiga no disco e refogue a cebola.",
              "Adicione a cenoura ralada e refogue mais um pouco.",
              "Quebre os ovos e mexa até cozinharem.",
              "Adicione a farinha de mandioca aos poucos, mexendo sempre.",
              "Tempere com sal, finalize com cheiro-verde e sirva."
          ]
      },
      {
          id: "coraçãozinho-na-cerveja",
          title: "96. Coraçãozinho de frango na cerveja",
          ingredients: [
              "1kg de coração de frango",
              "1 lata de cerveja pilsen",
              "1 cebola picada",
              "Sal, pimenta e molho inglês",
          ],
          instructions: [
              "Tempere os corações com sal, pimenta e molho inglês.",
              "Frite os corações no disco quente.",
              "Adicione a cebola e refogue.",
              "Despeje a cerveja e deixe cozinhar até o molho reduzir e engrossar.",
          ]
      },
      {
          id: "linguiça-com-mandioca-e-queijo",
          title: "97. Linguiça com mandioca e queijo coalho",
          ingredients: [
              "500g de linguiça toscana",
              "500g de mandioca cozida",
              "200g de queijo coalho em cubos",
              "Manteiga de garrafa",
          ],
          instructions: [
              "Frite a linguiça no disco e depois fatie.",
              "Adicione a mandioca e a manteiga de garrafa, e deixe dourar.",
              "Junte o queijo coalho e misture até começar a derreter.",
              "Sirva quente.",
          ]
      },
      {
          id: "file-de-tilapia-com-alcaparras",
          title: "98. Filé de tilápia com alcaparras",
          ingredients: [
              "4 filés de tilápia",
              "Sal, pimenta e suco de limão",
              "Manteiga",
              "2 colheres de sopa de alcaparras",
              "Salsinha picada"
          ],
          instructions: [
              "Tempere os filés com sal, pimenta e limão.",
              "Derreta a manteiga no disco e grelhe os filés dos dois lados.",
              "Adicione as alcaparras e a salsinha sobre os filés.",
              "Sirva com arroz branco e purê de batata.",
          ]
      },
      {
          id: "pao-recheado-com-carne-e-queijo",
          title: "99. Pão recheado com carne e queijo",
          ingredients: [
              "1 pão italiano redondo",
              "500g de carne moída refogada",
              "200g de queijo muçarela ralado",
              "Requeijão cremoso"
          ],
          instructions: [
              "Retire o miolo do pão, formando uma 'panela'.",
              "Misture a carne refogada com requeijão e o queijo.",
              "Recheie o pão com a mistura.",
              "Coloque no disco em fogo baixo e tampe para aquecer e derreter o queijo.",
          ]
      },
      {
          id: "romeu-e-julieta-no-disco",
          title: "100. Romeu e Julieta no disco",
          ingredients: [
              "Fatias grossas de queijo minas padrão",
              "Fatias de goiabada cascão",
          ],
          instructions: [
              "Grelhe as fatias de queijo no disco quente até dourarem dos dois lados.",
              "Coloque uma fatia de goiabada sobre cada fatia de queijo.",
              "Deixe no disco por mais um minuto para a goiabada amolecer.",
              "Sirva como sobremesa.",
          ]
      },
  ];

  type CheckedState = {
    [key: string]: boolean;
  };

export default function EntregavelPage() {
    const [checkedRecipes, setCheckedRecipes] = useState<CheckedState>({});

    useEffect(() => {
        try {
            const savedState = localStorage.getItem('checkedRecipes');
            if (savedState) {
                setCheckedRecipes(JSON.parse(savedState));
            }
        } catch (error) {
            console.error("Failed to parse checkedRecipes from localStorage", error);
        }
    }, []);

    const handleCheckedChange = (recipeId: string, isChecked: boolean) => {
        const newState = {
            ...checkedRecipes,
            [recipeId]: isChecked,
        };
        setCheckedRecipes(newState);
        try {
            localStorage.setItem('checkedRecipes', JSON.stringify(newState));
        } catch (error) {
            console.error("Failed to save checkedRecipes to localStorage", error);
        }
    };

    const handleRecipeSelect = (recipeId: string) => {
        if (recipeId) {
            window.location.hash = `#${recipeId}`;
        }
    };

    const completedCount = useMemo(() => Object.values(checkedRecipes).filter(Boolean).length, [checkedRecipes]);
    const progressPercentage = (completedCount / recipes.length) * 100;

  return (
    <div className="bg-background text-foreground min-h-screen font-body">
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 border-b border-border">
          <div className="container mx-auto px-4 py-4">
              <div className="flex flex-col items-center gap-4">
                  <h1 className="text-2xl md:text-3xl font-bold font-headline text-primary text-center">
                    Seu Livro de Receitas da Roça
                  </h1>
                  <p className="text-center text-muted-foreground max-w-2xl">
                    Parabéns por adquirir as receitas! Use os links abaixo para navegar e marque as que você já fez para acompanhar seu progresso.
                  </p>
                  <div className="w-full max-w-2xl">
                      <div className="flex justify-between items-center mb-1 text-sm font-medium">
                          <span className="text-primary">Progresso</span>
                          <span>{completedCount} de {recipes.length} receitas</span>
                      </div>
                      <Progress value={progressPercentage} className="h-3" />
                  </div>
              </div>
          </div>
          <nav className="py-3 border-t border-border/50">
            <div className="container mx-auto px-4 max-w-md">
                <Select onValueChange={handleRecipeSelect}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Navegar para uma receita..." />
                    </SelectTrigger>
                    <SelectContent>
                        {recipes.map(recipe => (
                        <SelectItem key={recipe.id} value={recipe.id}>
                            {recipe.title}
                        </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
          </nav>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="space-y-12 max-w-4xl mx-auto">
          {recipes.map((recipe) => (
            <Card key={recipe.id} id={recipe.id} className="scroll-mt-32 border-border/50 shadow-lg hover:border-primary/50 transition-all">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold font-headline text-primary">{recipe.title}</CardTitle>
                </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-1">
                    <h3 className="text-xl font-semibold font-headline mb-4 border-b pb-2">Ingredientes</h3>
                    <ul className="list-disc list-inside space-y-2 text-base text-muted-foreground">
                      {recipe.ingredients.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="md:col-span-2">
                    <h3 className="text-xl font-semibold font-headline mb-4 border-b pb-2">Modo de preparo</h3>
                    <ol className="list-decimal list-inside space-y-3 text-base text-muted-foreground">
                      {recipe.instructions.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ol>
                  </div>
                </div>
                <Separator className="my-6" />
                <div className="flex items-center space-x-2 justify-end">
                    <Checkbox 
                        id={`check-${recipe.id}`} 
                        onCheckedChange={(isChecked) => handleCheckedChange(recipe.id, isChecked as boolean)}
                        checked={checkedRecipes[recipe.id] || false}
                    />
                    <label
                        htmlFor={`check-${recipe.id}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        Marcar como feita!
                    </label>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
