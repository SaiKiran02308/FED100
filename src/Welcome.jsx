import React, { Component } from 'react';
import { Link } from 'react-router-dom';

class Welcome extends Component {
    render() {
        return (
            <div>
                <h1>Welcome Page</h1>
                <Link to ="/app"> App</Link> <br/>
                <Link href="/myapp">MyApp</Link> <br/>
            </div>
        );
    }
}
export default Welcome;