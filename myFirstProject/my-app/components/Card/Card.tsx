import react from 'react';
import {View, Text, TouchableOpacity, Alert} from 'react-native';
import styles from './Card.style';

type CardProps = {
    title: string;
    text: string;
}
const Card = (props: CardProps) => {
    return(
        <View style = {styles.container}>
            <View style = {styles.body}>
                <Text style ={styles.title}> {props.title} </Text>
                <Text style = {styles.text}> {props.text} </Text>
            </View>
        <TouchableOpacity
         style = {styles.button_container} 
         onPress={ () => Alert.alert( " You liked " + props.title + "'s post.")}>
            <Text style = {styles.button_text}> I LIKED </Text>
        </TouchableOpacity>
        </View>
    )
};

export default Card;