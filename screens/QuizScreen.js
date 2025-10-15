import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Animated, { FadeInUp } from 'react-native-reanimated';

const COLORS = {
  primary: "#0B3D91", // Bleu foncé
  secondary: "#4D91FF", // Bleu clair pour accents
  accent: "#FFD700", // Jaune
  background: "#F5F7FA", // Fond très clair
  cardBackground: "#FFFFFF", // Fond de carte/bulle blanc
  textPrimary: "#1A202C", // Texte principal foncé
  textSecondary: "#4A5568", // Texte secondaire
  border: "#E2E8F0", // Bordure subtile
  success: "#28A745", // Vert succès
  info: "#38B2AC", // Bleu-vert info
  warning: "#FFC107", // Jaune avertissement
  danger: "#E53E3E", // Rouge danger
  dangerText: "#FFFFFF", // Texte blanc sur danger
};

const quizData = [
  {
    question: "Quelle est la principale cause de l'érosion côtière ?",
    options: [
      "Activité volcanique",
      "Augmentation du niveau de la mer et tempêtes",
      "Tremblements de terre",
      "Déforestation intérieure",
    ],
    correctAnswer: "Augmentation du niveau de la mer et tempêtes",
    explanation: "L'érosion côtière est principalement causée par des phénomènes naturels accentués par le changement climatique, notamment la montée des eaux et l'intensification des tempêtes qui frappent les côtes.",
  },
  {
    question: "Comment peut-on prévenir l'érosion côtière ?",
    options: [
      "Construire des hôtels sur le rivage",
      "Planter des mangroves et restaurer les dunes",
      "Extraire du sable des plages",
      "Utiliser des produits chimiques agressifs",
    ],
    correctAnswer: "Planter des mangroves et restaurer les dunes",
    explanation: "La plantation de mangroves et la restauration des dunes sont des méthodes naturelles et efficaces pour stabiliser les sols côtiers et les protéger contre l'érosion.",
  },
  {
    question: "Quel est l'impact de l'érosion côtière sur l'écosystème ?",
    options: [
      "Augmentation de la biodiversité marine",
      "Perte d'habitats pour la faune et la flore",
      "Réduction de la pollution de l'eau",
      "Création de nouvelles zones de reproduction",
    ],
    correctAnswer: "Perte d'habitats pour la faune et la flore",
    explanation: "L'érosion détruit les habitats naturels essentiels pour de nombreuses espèces marines et terrestres, entraînant une perte de biodiversité et des déséquilibres écologiques.",
  },
  {
    question: "Que faire en cas d'alerte d'érosion côtière sévère ?",
    options: [
      "Continuer ses activités habituelles",
      "Évacuer la zone et contacter les autorités",
      "Construire des barrières de fortune",
      "Ignorer l'alerte",
    ],
    correctAnswer: "Évacuer la zone et contacter les autorités",
    explanation: "En cas d'alerte sévère, il est crucial de suivre les consignes des autorités, d'évacuer les zones à risque et de chercher un abri sûr pour garantir sa sécurité.",
  },
  {
    question: "Quel rôle jouent les récifs coralliens dans la protection côtière ?",
    options: [
      "Ils n'ont aucun impact sur la côte",
      "Ils agissent comme des brise-lames naturels",
      "Ils accélèrent l'érosion",
      "Ils attirent les tempêtes",
    ],
    correctAnswer: "Ils agissent comme des brise-lames naturels",
    explanation: "Les récifs coralliens réduisent la force des vagues et protègent les côtes des tempêtes, jouant un rôle vital dans la prévention de l'érosion.",
  },
  {
    question: "Quelle est une conséquence économique de l'érosion côtière ?",
    options: [
      "Augmentation du tourisme",
      "Perte de propriétés et d'infrastructures",
      "Diminution des coûts de construction",
      "Développement de nouvelles industries",
    ],
    correctAnswer: "Perte de propriétés et d'infrastructures",
    explanation: "L'érosion côtière entraîne la destruction de maisons, de routes et d'autres infrastructures, causant des pertes économiques importantes et nécessitant des coûts de reconstruction élevés.",
  },
];

const LIVES = 3; // Nombre de vies initiales

export default function QuizScreen({ navigation }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(LIVES);
  const [showResults, setShowResults] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isOptionSelected, setIsOptionSelected] = useState(false);

  useEffect(() => {
    if (lives === 0 && !showResults) {
      Alert.alert("Game Over!", "Vous n'avez plus de vies.", [
        { text: "Recommencer", onPress: restartQuiz },
        { text: "Retour", onPress: () => navigation.goBack() },
      ]);
      setShowResults(true); // Afficher les résultats même si game over
    }
  }, [lives, showResults, navigation]);

  const handleAnswer = (selected) => {
    if (isOptionSelected) return;

    setSelectedOption(selected);
    setIsOptionSelected(true);

    if (selected === quizData[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    } else {
      setLives(lives - 1);
    }
  };

  const handleNextQuestion = () => {
    const nextQuestionIndex = currentQuestionIndex + 1;
    if (nextQuestionIndex < quizData.length) {
      setCurrentQuestionIndex(nextQuestionIndex);
      setSelectedOption(null);
      setIsOptionSelected(false);
    } else {
      setShowResults(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setLives(LIVES);
    setShowResults(false);
    setSelectedOption(null);
    setIsOptionSelected(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back-outline" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Quiz Érosion Côtière</Text>
        <View style={styles.headerRight}>
          <View style={styles.scoreContainer}>
            <Ionicons name="star" size={20} color={COLORS.accent} />
            <Text style={styles.scoreText}>{score}</Text>
          </View>
          <View style={styles.livesContainer}>
            <Ionicons name="heart" size={20} color={COLORS.danger} />
            <Text style={styles.livesText}>{lives}</Text>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <Animated.View entering={FadeInUp.delay(100)} style={styles.quizCard}>
          {showResults ? (
            <View style={styles.resultsContainer}>
              <Text style={styles.resultsText}>Votre score final : {score} / {quizData.length}</Text>
              <Text style={styles.encouragementText}>
                {score === quizData.length
                  ? "Félicitations ! Vous êtes un expert en érosion côtière !"
                  : score >= quizData.length / 2
                  ? "Bien joué ! Continuez à apprendre et à vous améliorer !"
                  : "Continuez à apprendre ! Chaque effort compte pour protéger nos côtes."}
              </Text>
              <TouchableOpacity onPress={restartQuiz} style={styles.restartButton}>
                <Ionicons name="refresh-outline" size={20} color={COLORS.dangerText} style={{ marginRight: 8 }} />
                <Text style={styles.restartButtonText}>Recommencer le quiz</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.restartButton, { marginTop: 10, backgroundColor: COLORS.secondary }]}>
                <Ionicons name="arrow-undo-outline" size={20} color={COLORS.dangerText} style={{ marginRight: 8 }} />
                <Text style={styles.restartButtonText}>Retour aux conseils</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.questionContainer}>
              <Text style={styles.questionNumber}>Question {currentQuestionIndex + 1} / {quizData.length}</Text>
              <Text style={styles.questionText}>
                {quizData[currentQuestionIndex].question}
              </Text>
              <View style={styles.optionsContainer}>
                {quizData[currentQuestionIndex].options.map((option, i) => {
                  const isCorrect = option === quizData[currentQuestionIndex].correctAnswer;
                  const isSelected = selectedOption === option;
                  const optionStyle = [
                    styles.optionButton,
                    isSelected && (isCorrect ? styles.correctOption : styles.incorrectOption),
                  ];
                  const optionTextStyle = [
                    styles.optionText,
                    isSelected && (isCorrect ? styles.correctOptionText : styles.incorrectOptionText),
                  ];

                  return (
                    <TouchableOpacity
                      key={i}
                      style={optionStyle}
                      onPress={() => handleAnswer(option)}
                      disabled={isOptionSelected}
                    >
                      <Text style={optionTextStyle}>{option}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              {isOptionSelected && ( // Afficher la réponse et l'explication si une option est sélectionnée
                <Animated.View entering={FadeInUp.delay(200)} style={styles.explanationContainer}>
                  <Text style={styles.explanationTitle}>
                    {selectedOption === quizData[currentQuestionIndex].correctAnswer
                      ? "Correct !" : `Faux. La bonne réponse est : ${quizData[currentQuestionIndex].correctAnswer}`}
                  </Text>
                  <Text style={styles.explanationText}>
                    {quizData[currentQuestionIndex].explanation}
                  </Text>
                </Animated.View>
              )}
              <TouchableOpacity
                onPress={handleNextQuestion}
                style={styles.nextQuestionButton}
                disabled={!isOptionSelected}
              >
                <Text style={styles.nextQuestionButtonText}>
                  {currentQuestionIndex === quizData.length - 1 ? 'Terminer le quiz' : 'Question suivante'}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.cardBackground,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  scoreText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.accent,
  },
  livesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  livesText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.danger,
  },
  scrollViewContent: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quizCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    padding: 25,
    width: '100%',
    maxWidth: 500,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 4,
  },
  questionContainer: {
    alignItems: 'center',
  },
  questionNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 10,
  },
  questionText: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: 25,
    textAlign: 'center',
  },
  optionsContainer: {
    width: '100%',
    marginBottom: 20,
  },
  optionButton: {
    backgroundColor: COLORS.cardBackground,
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '500',
    textAlign: 'center',
  },
  correctOption: {
    backgroundColor: COLORS.success + '20', 
    borderColor: COLORS.success,
  },
  correctOptionText: {
    color: COLORS.success,
  },
  incorrectOption: {
    backgroundColor: COLORS.danger + '20', 
    borderColor: COLORS.danger,
  },
  incorrectOptionText: {
    color: COLORS.danger,
  },
  explanationContainer: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: 15,
    marginTop: 10,
    marginBottom: 20,
    width: '100%',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.info,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 5,
  },
  explanationText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  nextQuestionButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
    width: '100%',
  },
  nextQuestionButtonText: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.dangerText,
  },
  resultsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
  },
  resultsText: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginBottom: 20,
    textAlign: 'center',
  },
  encouragementText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  restartButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 12,
    marginTop: 10,
    width: '80%',
  },
  restartButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.dangerText,
  },
});
