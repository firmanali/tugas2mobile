import axios from 'axios';

export default class EndPointAccess {
    urlMeteo: string;
    constructor(url: string) {
        this.urlMeteo = url;
    }

    async getRes() {
        return await axios.get(this.urlMeteo);
    }
}