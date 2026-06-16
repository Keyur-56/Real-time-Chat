import { Box, Typography, styled, Divider } from "@mui/material";

const Component = styled(Box)`
    background: #f8f9fa;
    padding: 30px 0;
    text-align: center;
    height: 100vh;
`

const Container= styled(Box)`
    padding: 0 200px;
`

const Title = styled(Typography)`
    font-size: 32px;
    margin: 25px 0 10px 0;
    font-family: inherit;
    font-weight: 350;
    color: #41525d;
`

const Text = styled(Typography)`
    font-size: 14px
    font-family: inherit;
    font-weight: 400;
    color: #667781;
`

const Divide = styled(Divider)`
    margin: 40px 0;
    opacity: 0.4;
`

const EmptyChat = () => {
    return(
        <Component>
            <Box>
                <Title>ROOM WEB</Title>
                <Text>Now you can login without phone number.</Text>
                <Text>Use email instead!</Text>
                <Divide/>
            </Box>
        </Component>
    )
}
export default EmptyChat;