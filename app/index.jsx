import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const App = () => {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([
    { id: '1', text: 'Complete Assignment' },
    { id: '2', text: 'Learn React Native' },
    { id: '3', text: 'Read a Book' },
    { id: '4', text: 'Go for a Walk' },
    { id: '5', text: 'Submit Lab Work' },
  ]);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const starAnim1 = useRef(new Animated.Value(0)).current;
  const starAnim2 = useRef(new Animated.Value(0)).current;
  const starAnim3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // Continuous rotation for decorative element
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 20000,
        useNativeDriver: true,
      })
    ).start();

    // Twinkling stars animation
    const twinkleStar = (anim, delay) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration: 1500,
            delay: delay,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0.3,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    twinkleStar(starAnim1, 0);
    twinkleStar(starAnim2, 500);
    twinkleStar(starAnim3, 1000);
  }, []);

  const addTask = () => {
    if (task.trim().length === 0) {
      alert('Please enter a task!');
      return;
    }
    setTasks([
      ...tasks,
      {
        id: Date.now().toString(),
        text: task.trim(),
      },
    ]);
    setTask('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const renderItem = ({ item, index }) => (
    <Animated.View
      style={[
        styles.taskItem,
        {
          opacity: fadeAnim,
          transform: [
            {
              scale: scaleAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0.9, 1],
              }),
            },
          ],
        },
      ]}
    >
      <Text style={styles.serialNumber}>{index + 1}</Text>
      <Text style={styles.taskText}>{item.text}</Text>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteTask(item.id)}
      >
        <Text style={styles.deleteText}>✖</Text>
      </TouchableOpacity>
    </Animated.View>
  );

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0E27" />
      
      {/* Space Background with animated elements */}
      <View style={styles.background}>
        {/* Animated Stars */}
        <Animated.View
          style={[
            styles.star,
            {
              top: '10%',
              left: '15%',
              opacity: starAnim1,
              transform: [{ scale: starAnim1 }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.star,
            {
              top: '25%',
              right: '20%',
              opacity: starAnim2,
              transform: [{ scale: starAnim2 }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.star,
            {
              bottom: '30%',
              left: '10%',
              opacity: starAnim3,
              transform: [{ scale: starAnim3 }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.star,
            {
              top: '60%',
              right: '15%',
              opacity: starAnim1,
              transform: [{ scale: starAnim1 }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.star,
            {
              top: '80%',
              left: '25%',
              opacity: starAnim2,
              transform: [{ scale: starAnim2 }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.star,
            {
              top: '45%',
              left: '50%',
              opacity: starAnim3,
              transform: [{ scale: starAnim3 }],
            },
          ]}
        />

        {/* Rotating Galaxy */}
        <Animated.View
          style={[
            styles.galaxy,
            {
              transform: [{ rotate: rotateInterpolate }],
            },
          ]}
        />
      </View>

      {/* Header */}
      <Animated.View
        style={[
          styles.header,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Text style={styles.headerTitle}>QuickList</Text>
        <Text style={styles.headerSubtitle}>Your Personal To-Do List</Text>
      </Animated.View>

      {/* Input Area */}
      <Animated.View
        style={[
          styles.inputContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <TextInput
          style={styles.input}
          placeholder="Enter a task..."
          placeholderTextColor="#8892B0"
          value={task}
          onChangeText={setTask}
          onSubmitEditing={addTask}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>+ Add Task</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Task List */}
      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Footer - Total Tasks */}
      <Animated.View
        style={[
          styles.footer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Text style={styles.totalTasks}>Total Tasks</Text>
        <Text style={styles.taskCount}>{tasks.length}</Text>
      </Animated.View>

      {/* Bottom Navigation */}
      <Animated.View
        style={[
          styles.bottomNav,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navText}> 🏠︎ </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navText}> 🔍︎</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navText}> 🛠</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#270f0a',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#10142a',
    overflow: 'hidden',
  },
  star: {
    position: 'absolute',
    width: 4,
    height: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 3,
  },
  galaxy: {
    position: 'absolute',
    width: width * 1.5,
    height: width * 1.5,
    top: -height * 0.3,
    left: -width * 0.25,
    backgroundColor: 'transparent',
    borderRadius: width * 0.75,
    borderWidth: 2,
    borderColor: 'rgba(100, 149, 237, 0.1)',
    shadowColor: '#6b63ff5d',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 50,
    elevation: 5,
  },
  header: {
    padding: 20,
    // color: '#ffffff',
    paddingTop: 10,
    backgroundColor: '#5d55f398',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(108, 99, 255, 0.3)',
    backdropFilter: 'blur(10px)',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: 'rgba(108, 99, 255, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8892B0',
    marginTop: 4,
    letterSpacing: 2,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: 'rgba(26, 30, 65, 0.9)',
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(108, 99, 255, 0.3)',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
    backdropFilter: 'blur(10px)',
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 16,
    color: '#FFFFFF',
    paddingHorizontal: 10,
  },
  addButton: {
    backgroundColor: '#6C63FF',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
    justifyContent: 'center',
    shadowColor: '#6b63ff5d',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 3,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  listContainer: {
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 10,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(26, 30, 65, 0.85)',
    padding: 15,
    marginVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(108, 99, 255, 0.2)',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
    backdropFilter: 'blur(5px)',
  },
  serialNumber: {
    fontSize: 18,
    fontWeight: '600',
    color: '#efeef8',
    marginRight: 12,
    minWidth: 25,
    textShadowColor: 'rgba(108, 99, 255, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
  taskText: {
    flex: 1,
    fontSize: 16,
    color: '#E6E6FA',
  },
  deleteButton: {
    padding: 5,
  },
  deleteText: {
    fontSize: 18,
    color: '#a37ff0',
    fontWeight: '600',
    textShadowColor: 'rgba(41, 38, 49, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: 'rgba(10, 14, 39, 0.8)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(108, 99, 255, 0.3)',
    backdropFilter: 'blur(10px)',
  },
  totalTasks: {
    fontSize: 19,
    fontWeight: '600',
    color: '#eef0f5',
  },
  taskCount: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f4f4f9',
    textShadowColor: 'rgba(74, 74, 79, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: 'rgba(10, 14, 39, 0.9)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(108, 99, 255, 0.2)',
    backdropFilter: 'blur(10px)',
  },
  navItem: {
    paddingHorizontal: 20,
    paddingVertical: 5,
  },
  navText: {
    fontSize: 24,
    text: 'bold',
    color: '#8892B0',
    fontWeight: '500',
  },
});

export default App;