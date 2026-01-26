import { Collection, MongoClient } from 'mongodb'
import { AccountModel } from '../../../../domain/models/account'

export const MongoHelper = {
  client: null as unknown as MongoClient,

  async connect(uri: string): Promise<void> {
    const url = process.env.MONGO_URL ?? 'mongodb://localhost:27017'
    this.client = new MongoClient(url)
    await this.client.connect()
  },

  async disconnect(): Promise<void> {
    await this.client.close()
  },

  getCollection(name: string) {
    return this.client.db().collection(name)
  },

  map(data: any): any {
    const { _id, ...dataWithoutId } = data
    return Object.assign({}, dataWithoutId, { id: _id.toString() })
  }
}
