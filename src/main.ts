import {Plugin} from 'obsidian';
import {DEFAULT_SETTINGS, MyPluginSettings } from "./settings";

// Remember to rename these classes and interfaces!

export default class SpacelessComments extends Plugin {
	settings: MyPluginSettings;

	async onload() {
		
	}

	onunload() {
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData() as Partial<MyPluginSettings>);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
