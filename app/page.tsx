'use client'

import s from './styles/index.module.scss'
import {Button, Divider, message, Slider, Spin, Tag} from "antd";
import TextArea from "antd/lib/input/TextArea";
import {useEffect, useRef, useState} from "react";
import classNames from "classnames";
import localforage from 'localforage';
import dayjs from "dayjs";
import {ArrowDownOutlined, PauseOutlined, CaretRightOutlined} from '@ant-design/icons';

//语调
const presetTones = [
    {value: '温柔', name: '🥰 温柔'},
    {value: '高冷', name: '🧊 高冷'},
    {value: '活泼', name: '🎈 活泼'},
    {value: '严肃', name: '🧐 严肃'},
    {value: '慵懒', name: '😴 慵懒'},
    {value: '俏皮', name: '😜 俏皮'},
    {value: '深沉', name: '🌊 深沉'},
    {value: '干练', name: '⚡ 干练'},
    {value: '凌厉', name: '🗡️ 凌厉'},
    {value: '磁性', name: '🧲 磁性'},
    {value: '醇厚', name: '🍷 醇厚'},
    {value: '清亮', name: '🔔 清亮'},
    {value: '空灵', name: '🕊️ 空灵'},
    {value: '稚嫩', name: '🍼 稚嫩'},
    {value: '苍老', name: '🧓 苍老'},
    {value: '甜美', name: '🍬 甜美'},
    {value: '沙哑', name: '🎤 沙哑'},
    {value: '醇雅', name: '☕ 醇雅'},
    {value: '颤抖', name: '😰 颤抖'},
    {value: '破音', name: '💔 破音'},
    {value: '鼻音', name: '🤧 鼻音'},
]

//情绪
const presetEmotions = [
    {value: '开心', name: '😄 开心'},
    {value: '悲伤', name: '😢 悲伤'},
    {value: '愤怒', name: '😡 愤怒'},
    {value: '恐惧', name: '😨 恐惧'},
    {value: '惊讶', name: '😲 惊讶'},
    {value: '兴奋', name: '🤩 兴奋'},
    {value: '委屈', name: '🥺 委屈'},
    {value: '平静', name: '😌 平静'},
    {value: '冷漠', name: '😐 冷漠'},
    {value: '怅然', name: '😔 怅然'},
    {value: '欣慰', name: '🥲 欣慰'},
    {value: '无奈', name: '🤷 无奈'},
    {value: '愧疚', name: '😞 愧疚'},
    {value: '释然', name: '😮‍💨 释然'},
    {value: '嫉妒', name: '😒 嫉妒'},
    {value: '厌倦', name: '🥱 厌倦'},
    {value: '忐忑', name: '😖 忐忑'},
    {value: '动情', name: '💕 动情'},
    {value: '紧张', name: '😬 紧张'},
    {value: '激动', name: '😆 激动'},
    {value: '疲惫', name: '😩 疲惫'},
    {value: '撒娇', name: '😘 撒娇'},
    {value: '心虚', name: '😅 心虚'},
    {value: '不耐烦', name: '🙄 不耐烦'},
]

//方言
const presetDialects = [
    {value: '东北话', name: '东北话'},
    {value: '河南话', name: '河南话'},
    {value: '四川话', name: '四川话'},
    {value: '粤语', name: '粤语'},
    {value: '台湾腔', name: '台湾腔'},
    {value: '上海话', name: '上海话'},
    {value: '陕西话', name: '陕西话'},
    {value: '湖南话', name: '湖南话'},
    {value: '天津话', name: '天津话'},
    {value: '山东话', name: '山东话'},
    {value: '闽南语', name: '闽南语'},
]

//角色扮演
const presetRoles = [
    {value: '孙悟空', name: '🐵 孙悟空'},
    {value: '林黛玉', name: '🌸 林黛玉'},
    {value: '新闻主播', name: '📺 新闻主播'},
    {value: '卡通角色', name: '🎈 卡通角色'},
    {value: '老爷爷', name: '👴 老爷爷'},
    {value: '机器人', name: '🤖 机器人'},
    {value: '解说员', name: '🎙️ 解说员'},
]

//声音
const presetVoicers = [
    {name: '👧冰糖', value: '冰糖', lang: '中文', gender: '女性'},
    {name: '👧茉莉', value: '茉莉', lang: '中文', gender: '女性'},
    {name: '👦苏打', value: '苏打', lang: '中文', gender: '男性'},
    {name: '👦白桦', value: '白桦', lang: '中文', gender: '男性'},
    {name: '👧Mia', value: 'Mia', lang: '英文', gender: '女性'},
    {name: '👧Chloe', value: 'Chloe', lang: '英文', gender: '女性'},
    {name: '👦Milo', value: 'Milo', lang: '英文', gender: '男性'},
    {name: '👦Dean', value: 'Dean', lang: '英文', gender: '男性'},
]

interface TTSRecord {
    tone: string;
    emotion: string;
    dialect: string;
    role: string;
    voicer: string;
    content: string;
    customStyle: string;
    audio?: Blob;
    id: number;
    createTime: number;
    loading?: boolean;
}

class PlayControl {
    duration: number = 0;
    audio: HTMLAudioElement;
    onloadedmetadata: Promise<boolean>;
    inPlaying: boolean = false;
    audioUrl: string;
    _onPlaying?: (currentTime: number) => void;
    _onPlayEnd?: () => void;

    constructor(audioBlob: Blob) {
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);

        this.audioUrl = audioUrl;

        this.onloadedmetadata = new Promise((resolve) => {
            audio.onloadedmetadata = () => {
                this.duration = audio.duration;
                resolve(true);
            };
        });

        this.audio = audio;
    }

    set onPlaying(onPlayingCallback: (currentTime: number) => void) {
        this._onPlaying = onPlayingCallback;
        this.audio.ontimeupdate = () => {
            if (this._onPlaying) this._onPlaying(this.currentTime);
        }
    }

    set onPlayEnd(onPlayEndCallback: () => void) {
        this._onPlayEnd = onPlayEndCallback;
        this.audio.onended = () => {
            if (this._onPlayEnd) this._onPlayEnd();
            this.inPlaying = false;
        }
    }

    //播放
    play() {
        void this.audio?.play();
        this.inPlaying = true;
    }

    //暂停
    pause() {
        void this.audio?.pause();
        this.inPlaying = false;
    }

    /**
     * 将秒格式化为时:分:秒的格式
     * @param seconds
     */
    formatTime(seconds: number) {
        seconds = Math.floor(seconds);
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        if (hours > 0) {
            return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        }
        return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    //音频时长 时:分:秒
    get formatDuration() {
        return this.formatTime(this.duration)
    }

    //当前播放进度 时:分:秒
    get formatProgress() {
        return this.formatTime(this.currentTime);
    }

    //当前播放进度 单位：秒
    get currentTime() {
        return this.audio.currentTime;
    }

    //当前播放进度 百分比
    get progress() {
        return this.currentTime / this.duration * 100;
    }

}

const base64ToBlob = (base64: string, type: string): Blob => {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], {type});
};


const localRecordPrefix = 'tts-';
const maxLocalRecordsSize = 10;

export default function Home() {

    const [tone, setTone] = useState('');
    const [emotion, setEmotion] = useState('');
    const [dialect, setDialect] = useState('');
    const [role, setRole] = useState('');
    const [voicer, setVoicer] = useState('冰糖')
    const [content, setContent] = useState('')
    const [customStyle, setCustomStyle] = useState('')

    const [ttsRecords, setTTSRecords] = useState<TTSRecord[]>([])

    const [playControls, setPlayControls] = useState<Record<string, PlayControl>>({});

    const achievementsContainerRef = useRef<HTMLDivElement>(null);

    //音调
    const handleToneClick = (value: string) => {
        if (value !== tone) {
            setTone(value)
        } else {
            setTone('')
        }
    }

    //情绪
    const handleEmotionClick = (value: string) => {
        if (value !== emotion) {
            setEmotion(value)
        } else {
            setEmotion('')
        }
    }

    //方言
    const handleDialectClick = (value: string) => {
        if (value !== dialect) {
            setDialect(value)
        } else {
            setDialect('')
        }
    }

    //角色
    const handleRoleClick = (value: string) => {
        if (value !== role) {
            setRole(value)
        } else {
            setRole('')
        }
    }

    //开始合成
    const submit = async () => {

        if (!content.trim()) {
            message.info('请输入要转语音的文本')
            return;
        }

        const currentTime = new Date().getTime()

        const record: TTSRecord = {
            tone,
            emotion,
            dialect,
            role,
            voicer,
            content,
            customStyle,
            id: currentTime,
            createTime: currentTime,
            loading: true
        }

        const records = [record, ...ttsRecords];

        const removedItem = records.length > maxLocalRecordsSize? records.pop(): undefined;

        setTTSRecords(records);

        achievementsScrollToTop();

        const resp = await fetch('/api/tts', {
            method: 'post',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                tone,
                emotion,
                dialect,
                role,
                voicer,
                content,
                customStyle,
            })
        });

        const data = await resp.json();
        if (data?.choices && data?.choices[0] && data?.choices[0]?.message?.audio?.data) {
            const audioData = data?.choices[0]?.message?.audio?.data;
            const audioBlob = base64ToBlob(audioData, 'audio/wav');


            delete record.loading;
            record.audio = audioBlob;

            setTTSRecords([...records]);

            void localforage.setItem(localRecordPrefix + currentTime, record);
            void removeRecord(localRecordPrefix + removedItem?.id);

            const playControl = new PlayControl(audioBlob);
            await playControl.onloadedmetadata;
            setPlayControls({
                [record.id]: playControl,
                ...playControls
            });
        }

    }

    const getAchievementDesc = (record: TTSRecord) => {
        let s = record.voicer;
        if (record.tone) s += ` | ${record.tone}`
        if (record.emotion) s += ` | ${record.emotion}`
        if (record.dialect) s += ` | ${record.dialect}`
        if (record.role) s += ` | ${record.role}`
        if (record.customStyle) s += ` | ${record.customStyle}`

        return s;
    }

    const play = (id: number) => {
        Object.values(playControls).filter(item => item.inPlaying).forEach(item => item.pause())
        const playControl = playControls[id];
        playControl?.play();
        setPlayControls({...playControls})
    }
    const pause = (id: number) => {
        const playControl = playControls[id];
        playControl?.pause();
        setPlayControls({...playControls})
    }
    const changeProgress = (record: TTSRecord, percent: number) => {
        const playControl = playControls[record.id];
        if (!playControl || !playControl.audio) return;
        // eslint-disable-next-line react-hooks/immutability
        playControl.audio.currentTime = playControl.duration * percent;
    }
    const download = (record: TTSRecord) => {
        const a = document.createElement('a');
        a.href = playControls[record.id].audioUrl;
        a.download = record.id + '.wav';
        a.click();
    }

    const removeRecord = (key: string) => {
        void localforage.removeItem(key);
    }

    const achievementsScrollToTop = () => {
        achievementsContainerRef.current?.scrollTo({top: 0, behavior: 'smooth'});
    }

    const initRecords = async () => {
        localforage.config({
            name: 'xmmimo-tts',
            storeName: 'tts-records'
        });

        const keys = (await localforage.keys()).filter(item => item.startsWith(localRecordPrefix));
        keys.sort((a, b) => {
            return parseInt(b.substring(localRecordPrefix.length)) - parseInt(a.substring(localRecordPrefix.length));
        });

        const records: TTSRecord[] = [];
        const playControls: Record<number, PlayControl> = {};
        const playControlsProcesses: Promise<boolean>[] = [];
        for (let i = 0; i < keys.length; i++) {
            const key = keys[i];
            if (i >= maxLocalRecordsSize) {
                void removeRecord(key);
                continue;
            }
            const item = await localforage.getItem<TTSRecord>(key);
            if (item && item.audio) {
                records.push(item);
                const playControl = new PlayControl(item.audio);
                playControls[item.id] = playControl;
                playControlsProcesses.push(playControl.onloadedmetadata)
            }
        }
        setTTSRecords(records);
        setPlayControls(playControls);
        await Promise.allSettled(playControlsProcesses);
        setPlayControls({...playControls});
        achievementsScrollToTop();

    }

    useEffect(() => {
        for (const playControl of Object.values(playControls)) {
            playControl.onPlayEnd = () => {
                setPlayControls({
                    ...playControls,
                });
            }
            playControl.onPlaying = () => {
                console.log('playing')
                setPlayControls({
                    ...playControls,
                });
            }
        }
    }, [playControls])

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        void initRecords();
    }, [])

    return (
        <div className={s.container}>
            <div className={s.header}>
                <div className={s.title}><span className={'font-bold'}>xmmimo-tts</span> <span>语音合成</span></div>
            </div>
            <div className={s.panel}>

                <div className={s.title}>文本</div>
                <TextArea placeholder="输入要转语音的文本" rows={4} value={content} allowClear={true}
                          onChange={e => setContent(e.target.value)}/>


                <div className={s.title}>声音</div>
                <div className={s.voices}>
                    {
                        presetVoicers.map(item => {
                            return <Tag key={item.value} variant={'outlined'}
                                        className={classNames(s.item, {[s.active]: voicer === item.value})}
                                        onClick={() => setVoicer(item.value)}>
                                <div>{item.name}</div>
                                <div className={s.desc}>{item.lang}·{item.gender}</div>
                            </Tag>
                        })
                    }
                </div>

                <div className={s.title}>音调</div>
                <div className={s.tones}>
                    {
                        presetTones.map(item => {
                            return <Tag key={item.value} variant={'outlined'}
                                        className={classNames(s.item, {[s.active]: tone === item.value})}
                                        onClick={() => handleToneClick(item.value)}>
                                {item.name}
                            </Tag>
                        })
                    }
                </div>

                <div className={s.title}>情绪</div>
                <div className={s.emotions}>
                    {
                        presetEmotions.map(item => {
                            return <Tag key={item.value} variant={'outlined'}
                                        className={classNames(s.item, {[s.active]: emotion === item.value})}
                                        onClick={() => handleEmotionClick(item.value)}>
                                {item.name}
                            </Tag>
                        })
                    }
                </div>

                <div className={s.title}>方言</div>
                <div className={s.dialects}>
                    {
                        presetDialects.map(item => {
                            return <Tag key={item.value} variant={'outlined'}
                                        className={classNames(s.item, {[s.active]: dialect === item.value})}
                                        onClick={() => handleDialectClick(item.value)}>
                                {item.name}
                            </Tag>
                        })
                    }
                </div>

                <div className={s.title}>角色扮演</div>
                <div className={s.roles}>
                    {
                        presetRoles.map(item => {
                            return <Tag key={item.value} variant={'outlined'}
                                        className={classNames(s.item, {[s.active]: role === item.value})}
                                        onClick={() => handleRoleClick(item.value)}>
                                {item.name}
                            </Tag>
                        })
                    }
                </div>

                <Divider />

                <div className={s.title}>自定义风格描述</div>
                <TextArea
                    placeholder="输入风格描述提示词，例如：用明亮活泼的青少年嗓音，带着恶作剧得逞后的得意与戏谑，语速偏快且咬字轻巧，在强调赌注时语气微微上扬。"
                    rows={2} value={customStyle} allowClear={true}
                    onChange={e => setCustomStyle(e.target.value)}/>


                <Button type="primary" block className={'mt-5'} onClick={submit}>🎙️ 开始合成</Button>


            </div>
            <div className={s.achievements} ref={achievementsContainerRef}>
                {
                    ttsRecords.map(item => {
                        return <div key={item.id} className={s.item}>
                            <div className={s.content}>{item.content}</div>
                            <div className={s.desc}>
                                <div>{dayjs(item.createTime).format('MM-DD HH:mm')}</div>
                                ·
                                <div>{getAchievementDesc(item)}</div>
                            </div>
                            <div className={s.playContainer}>
                                <div>{playControls[item.id]?.formatProgress}</div>
                                <Slider value={playControls[item.id]?.progress} min={0} max={100} className={'flex-1'}
                                        onChange={(v) => changeProgress(item, v / 100)} tooltip={{open: false}}/>
                                <div>{playControls[item.id]?.formatDuration}</div>
                                <div className={s.playControler}>
                                    {
                                        playControls[item.id]?.inPlaying &&
                                        <Button className={s.btn} shape={"circle"} onClick={() => {
                                            pause(item.id)
                                        }}><PauseOutlined/></Button>
                                    }
                                    {
                                        !playControls[item.id]?.inPlaying &&
                                        <Button className={s.btn} shape={"circle"} onClick={() => {
                                            play(item.id)
                                        }}><CaretRightOutlined/></Button>
                                    }
                                    <Button className={s.btn} shape={"circle"}
                                            onClick={() => download(item)}><ArrowDownOutlined/></Button>
                                    {
                                        item.loading && <div className={s.loading}>
                                            <Spin size="small"/>
                                        </div>
                                    }
                                </div>

                            </div>

                        </div>;
                    })
                }
                {
                    !ttsRecords?.length && <div className={'flex items-center justify-center mt-10 text-gray-500'}>暂无记录</div>
                }

            </div>
        </div>
    );
}