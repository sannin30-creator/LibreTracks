// Русская локализация: сообщения об ошибках и строка состояния.
const messages = {
  transport: {
    errors: {
      regionDurationOverlap:
        "Изменение высоты нельзя применить к песне «{{song}}» без растяжения, потому что изменение её длительности наложилось бы на «{{blockingSong}}». Оставьте промежуток между песнями или включите растяжение, чтобы сохранить длительность.",
      regionsOverlap:
        "После этой операции песня «{{firstSong}}» наложилась бы на «{{secondSong}}». Переместите одну из песен, чтобы оставить достаточно места, и повторите.",
      unknownSong: "другая песня",
      noSongLoaded: "Нет загруженного проекта для этой операции.",
      stateUnavailable:
        "Проект временно недоступен. Подождите немного и повторите.",
      invalidClipRange:
        "У клипа была бы недопустимая длительность или положение. Поправьте его края и повторите.",
      invalidTrackParent:
        "Дорожку нельзя поместить сюда. Выберите подходящую папку дорожек и повторите.",
      invalidSplitPoint:
        "Клип нельзя разрезать в этом месте. Поставьте курсор внутрь клипа и повторите.",
      songMoveOverlap:
        "Песню нельзя переместить сюда, потому что она наложилась бы на «{{blockingSong}}». Оставьте достаточно места между песнями и повторите.",
      songBeforeProjectStart:
        "Песню нельзя переместить раньше начала проекта.",
      regionResizeLeavesClipsOutside:
        "Песню нельзя укоротить: один или несколько клипов остались бы за её пределами. Сначала переместите или удалите эти клипы.",
      invalidRegionBounds:
        "У песни должно быть допустимое начало и конец, расположенный после начала.",
      invalidColor: "Недопустимый цвет. Выберите цвет и повторите.",
      emptySongName: "Введите название песни.",
      emptySectionName: "Введите название части.",
      emptyTrackName: "Введите название дорожки.",
      invalidWarpBpm:
        "Прежде чем включать растяжение, введите исходный BPM от 20 до 300.",
      invalidTranspose: "Изменение высоты должно быть от −12 до +12 полутонов.",
      invalidBpm: "BPM должен быть от 20 до 300.",
      invalidTimeSignature:
        "Введите допустимый размер, например 4/4 или 6/8.",
      invalidGain: "Недопустимое значение громкости. Верните его и повторите.",
      clipCannotUseFolderTrack:
        "Клип нельзя поместить на папку дорожек. Выберите аудио- или MIDI-дорожку.",
      invalidClipDuration: "Длительность клипа должна быть больше нуля.",
      clipDoesNotFit:
        "Клип не помещается в этот промежуток. Бросьте его внутрь песни или освободите больше места между соседними песнями.",
      libraryAssetInUse:
        "Этот аудиофайл нельзя удалить: он используется на шкале времени. Сначала удалите его клипы.",
      libraryAssetNotFound:
        "Этого файла библиотеки больше нет. Обновите библиотеку и повторите.",
      libraryFolderNotFound:
        "Этой папки библиотеки больше нет. Обновите библиотеку и повторите.",
      invalidLibraryFolder:
        "Недопустимое расположение папки. Папку нельзя переместить в саму себя или в одну из её подпапок.",
      invalidAudioImportFile:
        "Выбранный файл нельзя импортировать как аудио. Проверьте его название и формат и повторите.",
      noAudioFilesSelected: "Выберите хотя бы один аудиофайл для импорта.",
      stagedImportMissing:
        "Временный файл импорта больше недоступен. Выберите исходный файл заново.",
      midiTrackRequired:
        "Для этой операции нужна MIDI-дорожка. Выберите или создайте MIDI-дорожку и повторите.",
      invalidMidiChannel: "MIDI-канал должен быть от 1 до 16.",
      mixSceneUnavailable:
        "Сцена микса недоступна. Выберите существующую сцену и повторите.",
      destinationFolderUnavailable:
        "LibreTracks не смог определить, где создать проект. Выберите папку назначения и повторите.",
      invalidProjectName:
        "Недопустимое название проекта. Используйте название, допустимое для папки.",
      projectFolderExists:
        "Папка «{{name}}» уже существует в этом расположении. Выберите другое название проекта.",
      emptyPadName: "Введите название пэда.",
      officialPadReadOnly:
        "Официальные пэды нельзя редактировать. Создайте свой пэд, чтобы назначить собственное аудио.",
      sourceAudioNotFound:
        "Выбранного аудиофайла больше нет. Выберите его заново.",
      invalidPadArchive:
        "В скачанном пэде нет ни одной распознанной ноты.",
      padDownloadFailed:
        "Не удалось скачать пэд. Проверьте подключение к интернету и повторите.",
      padFileOperationFailed:
        "Не удалось сохранить файлы пэда. Проверьте свободное место на диске и права на папку.",
      audioStateUnavailable:
        "Аудиодвижок временно занят. Подождите немного и повторите.",
      invalidSongStructure:
        "У песни недопустимые границы или длительность. Проверьте её положение и длину и повторите.",
      invalidTrackStructure:
        "Расположение дорожек нарушено. Обновите проект или отмените последнее изменение дорожек.",
      clipOutsideSong:
        "Клип остался бы за пределами всех песен. Переместите его внутрь песни или расширьте границы песни.",
      clipCrossesSongs:
        "Клип не может переходить из одной песни в другую. Сначала укоротите или переместите клип.",
      invalidMarker:
        "У маркера недопустимое положение или сочетание клавиш. Переместите его в допустимое положение и повторите.",
      markersOutOfOrder:
        "Маркеры частей или предупреждений идут не по порядку или стоят в одном месте. Проверьте их положение на шкале времени и повторите.",
      signatureMarkersOutOfOrder:
        "Маркеры размера идут не по порядку или стоят в одном месте. Проверьте их положение на шкале времени и повторите.",
      invalidMidiData:
        "В MIDI-клипе есть недопустимый канал, нота или положение. Проверьте его события и повторите.",
      unsupportedProjectVersion:
        "Этот проект создан в неподдерживаемой версии LibreTracks. Обновите приложение и повторите.",
      unsupportedAudioFormat:
        "Этот аудиоформат не поддерживается. Преобразуйте файл в WAV, FLAC, MP3, OGG, M4A или AAC.",
      insufficientSpace:
        "Не хватает места: нужно {{needed}} ГБ, а свободно только {{free}} ГБ. Освободите место и повторите.",
      fileTooLargeForVolume:
        "Файл занимает около {{size}} ГБ, а назначение принимает файлы только до {{limit}} ГБ (флешка или SD-карта с файловой системой FAT32). Сохраните его на другой диск или переформатируйте накопитель в exFAT.",
      diskFull:
        "При записи на устройстве закончилось место. Освободите место и повторите.",
      invalidPackage:
        "Файл повреждён или неполный. Если он пришёл из облака или по передаче, скачайте его заново и повторите.",
      audioDecodeFailed:
        "LibreTracks не смог декодировать этот аудиофайл. Возможно, файл повреждён или использует неподдерживаемый кодек.",
      importSkippedFiles_one:
        "Импортировано всё, кроме файлов ({{count}}), которые не удалось прочитать: {{files}}.",
      importSkippedFiles_few:
        "Импортировано всё, кроме файлов ({{count}}), которые не удалось прочитать: {{files}}.",
      importSkippedFiles_many:
        "Импортировано всё, кроме файлов ({{count}}), которые не удалось прочитать: {{files}}.",
      importSkippedFiles_other:
        "Импортировано всё, кроме файлов ({{count}}), которые не удалось прочитать: {{files}}.",
      invalidPlaybackPosition:
        "Недопустимая позиция воспроизведения. Поставьте курсор внутрь шкалы времени и повторите.",
      invalidVampRange:
        "Вамп нельзя включить для этого диапазона. Выберите целую часть или допустимые такты.",
      audioDeviceFailed:
        "Не удалось открыть аудиоустройство. Проверьте, что оно подключено и не занято другим приложением.",
      networkUnavailable:
        "LibreTracks не смог подключиться к серверу. Проверьте подключение к интернету и повторите.",
      markerNotFound:
        "Этого маркера больше нет. Обновите проект и повторите.",
      fileOperationFailed:
        "LibreTracks не смог прочитать или записать нужный файл. Проверьте расположение и права. Подробности: {{message}}",
      audioEngineFailed:
        "Аудиодвижок не смог выполнить операцию. Подробности: {{message}}",
      operationFailed:
        "Не удалось выполнить операцию. Подробности: {{message}}",
      itemNotFound:
        "Выбранного объекта ({{item}}) больше нет. Обновите проект и повторите.",
      item: {
        clip: "клип",
        track: "дорожка",
        region: "песня",
        section: "часть",
      },
    },
    status: {
      songStarted: "Играет: {{name}}",
      allClipsSelected: "Выбраны все клипы.",
      clipsSplitAt: "Клипов разрезано: {{count}} (на {{time}}).",
      unsupportedDrop: "Неподдерживаемый тип файла",
      loadingSession: "Загрузка проекта...",
      preparingAudio: "Подготовка аудио...",
      applyingPitchChange: "Применение смены высоты...",
      preparingTransposedAudio: "Подготовка транспонированного аудио...",
      transposedAudioPrepareFailed: "Не удалось подготовить транспонированное аудио",
      cancelTransposedAudio: "Отмена",
      cancelTransposedAudioHint: "Вернуться к прежней тональности и темпу",
      unpackingPackage: "Распаковка пакета...",
      tracksReady: "Дорожек готово: {{ready}}/{{total}}",
      sourcesFailed: "Дорожек, не загрузившихся: {{count}}",
      error: "Ошибка: {{message}}",
      readyDesktop: "Проект готов к правке.",
      readyDemo:
        "Включён демонстрационный веб-режим. Контекстные действия уже работают по новой схеме DAW.",
      playbackPaused: "Воспроизведение приостановлено.",
      playbackStarted: "Воспроизведение запущено.",
      playbackStopped: "Воспроизведение остановлено.",
      movedToStart: "Переход в начало.",
      interfaceZoomChanged: "Размер интерфейса: {{percent}}%",
      actionUndone: "Действие отменено.",
      actionRedone: "Действие повторено.",
      noMarkerForDigit: "Нет маркера для цифры {{digit}}.",
      noSongForDigit: "Нет песни для цифры {{digit}}.",
      jumpCancelledDigit: "Переход отменён для цифры {{digit}}.",
      jumpCancelled: "Переход отменён.",
      selectionsCleared: "Выделение снято.",
      clipsDeleted: "Клипов удалено: {{count}}.",
      clipDeleted: "Клип удалён.",
      tracksDeleted: "Дорожек удалено: {{count}}.",
      clipMoved: "Клип перемещён: {{name}}",
      clipsMoved: "Клипов перемещено: {{count}} ({{name}}).",
      cursorMoved: "Курсор перемещён на {{time}}",
      noMarkersAhead:
        "Внимание: впереди нет маркеров; переход на следующем маркере проигнорирован.",
      jumpImmediate: "Немедленный переход к «{{name}}».",
      jumpNextMarker: "Запланирован переход к «{{name}}» на следующем маркере.",
      jumpAfterBars: "Запланирован переход к «{{name}}» через тактов: {{count}}.",
      noSongRegionAtCursor:
        "Внимание: для этой позиции не найдено текущей песни.",
      vampSectionEnabled: "Вамп включён для текущей части.",
      vampBarsEnabled: "Вамп включён на тактов: {{count}}.",
      vampDisabled: "Вамп выключен.",
      songJumpScheduled: "Запланирован переход к песне «{{name}}» | {{when}} | {{how}}.",
      jumpCancelledSection: "Переход отменён: {{name}}.",
      songCreatedInRange: "Песня создана между {{start}} и {{end}}.",
      markerCreatedAt: "Маркер создан на {{time}}.",
      baseTimelineBpmUpdated: "Базовый BPM шкалы времени изменён на {{bpm}}.",
      tempoMarkerCreated: "Маркер BPM создан на {{time}}: {{bpm}} BPM.",
      timeSignatureMarkerCreated: "Размер {{signature}} на {{time}}",
      timeSignatureUpdated: "Размер изменён на {{signature}}",
      timeSignatureMarkerDeleted: "Маркер размера удалён на {{time}}",
      timelineSelectionCleared: "Выделение на шкале времени снято.",
      songRenamed: "Песня переименована: {{name}}.",
      songKeyUpdated: "Тональность «{{name}}» → {{key}}.",
      songKeyCleared: "Тональность «{{name}}» сброшена.",
      regionTransposeUpdated:
        "Транспонирование песни «{{name}}» изменено: {{transpose}} полут.",
      songDeleted: "Песня удалена: {{name}}.",
      tempoMarkerUpdated: "Маркер BPM изменён на {{bpm}} BPM.",
      songFadesUpdated: "Затухание и нарастание обновлены: {{name}}.",
      clipFadesUpdated_one: "Затухание и нарастание обновлены для клипов: {{count}}.",
      clipFadesUpdated_few: "Затухание и нарастание обновлены для клипов: {{count}}.",
      clipFadesUpdated_many: "Затухание и нарастание обновлены для клипов: {{count}}.",
      clipFadesUpdated_other: "Затухание и нарастание обновлены для клипов: {{count}}.",
      songCountStyleUpdated: "Отсчёт для «{{name}}»: {{style}}.",
      regionWarpSourceBpmUpdated: "Исходный BPM изменён на {{bpm}} для «{{name}}».",
      regionTempoUpdated: "«{{name}}»: {{bpm}} BPM.",
      tempoMarkerDeleted: "Маркер BPM удалён на {{time}}.",
      tempoRampOn: "Плавный переход темпа включён на {{time}}.",
      tempoRampOff: "Плавный переход темпа убран на {{time}}.",
      tracksReordered: "Дорожек переставлено: {{count}}.",
      trackCreated: "Дорожка создана: {{name}}",
      trackRenamed: "Дорожка переименована: {{name}}",
      trackDeleted: "Дорожка удалена: {{name}}",
      trackTransposeUpdated: "Настройка транспонирования дорожки обновлена: {{name}}.",
      tracksTransposeUpdated:
        "Настройка транспонирования обновлена для дорожек: {{count}}.",
      trackMovedIntoFolder: "Дорожка перемещена в {{name}}",
      tracksMovedIntoFolder_one: "Дорожек перемещено в {{name}}: {{count}}.",
      tracksMovedIntoFolder_few: "Дорожек перемещено в {{name}}: {{count}}.",
      tracksMovedIntoFolder_many: "Дорожек перемещено в {{name}}: {{count}}.",
      tracksMovedIntoFolder_other: "Дорожек перемещено в {{name}}: {{count}}.",
      tracksRemovedFromFolder_one: "Дорожек вынесено из папок: {{count}}.",
      tracksRemovedFromFolder_few: "Дорожек вынесено из папок: {{count}}.",
      tracksRemovedFromFolder_many: "Дорожек вынесено из папок: {{count}}.",
      tracksRemovedFromFolder_other: "Дорожек вынесено из папок: {{count}}.",
      folderNotCreated: "Не удалось создать папку.",
      trackRemovedFromFolder: "Дорожка вынесена из папки: {{name}}",
      trackSelected: "Выбрана дорожка: {{name}}",
      tracksSelected: "Выбрано дорожек: {{count}}",
      regionSelected: "Выбрана песня: {{name}}.",
      clipsAdded: "Клипов добавлено из библиотеки: {{count}}.",
      folderSongCreated:
        "Песня «{{name}}» создана из дорожек библиотеки: {{count}}.",
      clipAdded: "Клип добавлен: {{name}}",
      clipSplitAt: "Клип разрезан на {{time}}",
      songSplitAt: "Песня разделена на {{time}}.",
      clipDuplicated: "Клип продублирован: {{name}}",
      clipsDuplicated: "Клипы продублированы.",
      markersDuplicated_one: "Маркеров продублировано: {{count}}.",
      markersDuplicated_few: "Маркеров продублировано: {{count}}.",
      markersDuplicated_many: "Маркеров продублировано: {{count}}.",
      markersDuplicated_other: "Маркеров продублировано: {{count}}.",
      markersDeleted_one: "Маркеров удалено: {{count}}.",
      markersDeleted_few: "Маркеров удалено: {{count}}.",
      markersDeleted_many: "Маркеров удалено: {{count}}.",
      markersDeleted_other: "Маркеров удалено: {{count}}.",
      clipsCopied: "Клипы скопированы.",
      clipsPasted: "Клипы вставлены.",
      markerCursorSent: "Курсор перемещён на {{name}}",
      markerRenamed: "Маркер переименован: {{name}}",
      markerKindSet: "{{name}}, тип: {{kind}}",
      markerDeleted: "Маркер удалён: {{name}}",
      openWithNeedsSession:
        "Сначала откройте или создайте проект, а затем импортируйте в него «{{name}}».",
      projectCreated: "Проект создан.",
      projectCreatedAt: "Проект создан в {{path}}.",
      projectSaved: "Проект сохранён.",
      projectSavedAt: "Проект сохранён в {{path}}.",
      projectSavedNewLocation: "Проект сохранён в новом расположении.",
      templateSaved: "Шаблон сохранён.",
      templateSavedDroppedRules_one:
        "Шаблон сохранён вместе со сценами. Правил с названиями конкретных дорожек не вошло: {{count}}, потому что шаблон не хранит эти дорожки.",
      templateSavedDroppedRules_few:
        "Шаблон сохранён вместе со сценами. Правил с названиями конкретных дорожек не вошло: {{count}}, потому что шаблон не хранит эти дорожки.",
      templateSavedDroppedRules_many:
        "Шаблон сохранён вместе со сценами. Правил с названиями конкретных дорожек не вошло: {{count}}, потому что шаблон не хранит эти дорожки.",
      templateSavedDroppedRules_other:
        "Шаблон сохранён вместе со сценами. Правил с названиями конкретных дорожек не вошло: {{count}}, потому что шаблон не хранит эти дорожки.",
      audioDeviceUpdated: "Аудиоустройство изменено: {{name}}.",
      audioDeviceSystemDefault: "Аудиоустройство переключено на системное по умолчанию.",
      outputSampleRateResetUnsupported:
        "Выбранное устройство не поддерживает {{sampleRate}} Гц. Частота дискретизации выхода изменена на «Авто».",
      audioDevicesRefreshed: "Список аудиоустройств обновлён.",
      midiDeviceUpdated: "MIDI-вход изменён: {{name}}.",
      midiDeviceDisabled: "MIDI-вход отключён.",
      midiDevicesRefreshed: "Список MIDI-устройств обновлён.",
      metronomeEnabled: "Метроном включён.",
      metronomeDisabled: "Метроном выключен.",
      voiceGuideEnabled: "Голосовой гид включён.",
      voiceGuideDisabled: "Голосовой гид выключен.",
      padEnabled: "Пэд включён.",
      padDisabled: "Пэд выключен.",
      metronomeVolumeUpdated: "Громкость метронома: {{volume}} дБ.",
      midiBindingLearned: "Привязка MIDI запомнена для {{key}}: {{binding}}.",
      midiMappingsReset: "Привязки MIDI сброшены.",
      midiMappingsUpdated: "Привязка MIDI обновлена.",
      audioRoutingUpdated: "Маршрутизация звука обновлена.",
      metronomeSoundUpdated: "Звук метронома обновлён.",
      voiceGuideUpdated: "Голосовой гид обновлён.",
      timelineNavigationSchemeUpdated: "Схема навигации по шкале времени обновлена.",
      timelinePlayheadFollowModeUpdated: "Режим слежения за курсором обновлён.",
      songTrackLayoutUpdated: "Расположение дорожек песен обновлено.",
      pauseAtSongEndUpdated: "Пауза в конце песни обновлена.",
      vampBetweenSongsUpdated: "Вамп между песнями обновлён.",
      trackMeterModeUpdated: "Индикаторы дорожек обновлены.",
      fadeOutStopUpdated: "Настройки затухания обновлены.",
      midiSettingsUpdated: "Настройки MIDI обновлены.",
      referenceImportedAudioUpdated: "Поведение импорта аудио обновлено.",
      autoColorNewTracksUpdated: "Автоматическая раскраска дорожек обновлена.",
      tracksColoredByGroup: "Дорожки раскрашены по группам.",
      tracksSortedByGroup: "Дорожки отсортированы по группам.",
      tracksAlreadySortedByGroup: "Дорожки уже отсортированы по группам.",
      noTrackGroupRecognized: "Ни одна дорожка не изменилась: у них уже цвет их группы или их названия не подходят ни к одной группе.",
      autoWarpUpdated: "Автоматическое растяжение обновлено.",
      prerenderedPitchUpdated: "Подготовленная смена высоты обновлена.",
      autoSaveUpdated: "Автосохранение обновлено.",
      projectAutoSaved: "Проект сохранён автоматически.",
      trackRoutingUpdated: "Маршрутизация дорожки обновлена.",
      tracksRoutingUpdated: "Маршрутизация обновлена для дорожек: {{count}}.",
      importRequiresSession:
        "Создайте или откройте проект, прежде чем импортировать аудио в библиотеку.",
      libraryUpdated: "Библиотека обновлена, файлов: {{count}}.",
      libraryAssetDeleted: "Файл удалён: {{name}}",
      libraryAssetsDeleted: "Файлов удалено из библиотеки: {{count}}.",
      createFolderRequiresSession:
        "Создайте или откройте проект, прежде чем создавать виртуальные папки.",
      virtualFolderCreated: "Виртуальная папка создана: {{name}}",
      libraryAssetsMoved: "Файлов перемещено в {{name}}: {{count}}.",
      libraryAssetsMovedRoot: "Файлов перемещено в корень библиотеки: {{count}}.",
      renameFolderRequiresSession:
        "Создайте или откройте проект, прежде чем переименовывать виртуальные папки.",
      virtualFolderRenamed: "Виртуальная папка переименована: {{from}} -> {{to}}",
      virtualFolderDeleted: "Виртуальная папка удалена: {{name}}",
      rulerSeekLocked:
        "Перемотка заблокирована. Нажмите на замок, чтобы разблокировать.",
      rangeSelected: "Выбран диапазон: {{start}} - {{end}}.",
      tempoUpdated: "Темп изменён на {{bpm}} BPM.",
      tapTempoWaiting: "Тап-темп включён. Нажмите ещё раз, чтобы задать BPM.",
      tapTempoUpdated: "Тап-темп: {{bpm}} BPM.",
      settingsLanguageUpdated: "Язык изменён: {{name}}.",
      settingsLanguageSystem: "Язык интерфейса: как в системе.",
      libraryImportStarting: "Подготовка импорта файлов...",
      songImported: "Песня импортирована в текущий проект.",
      sessionExported: "Проект экспортирован.",
      externalProjectImported:
        "Проект Reaper/Ableton импортирован в текущий проект.",
      externalProjectImportedAndSaved:
        "Проект Reaper/Ableton импортирован и сохранён.",
      externalProjectImportedAndSavedAt:
        "Проект Reaper/Ableton импортирован и сохранён в {{path}}.",
      externalProjectImportedNeedsSave:
        "Проект Reaper/Ableton импортирован. Когда будете готовы, сохраните его командой «Сохранить как».",
      packageImportedAt: "Пакет импортирован в {{time}}.",
      externalProjectImportedAt: "Проект Reaper/Ableton импортирован в {{time}}.",
      externalDropMixed: "Бросайте либо пакет песни, либо аудиофайлы, но не вместе.",
      externalDropUnsupported:
        "Неподдерживаемый тип файла. Бросайте аудиофайлы или пакет .ltpkg.",
      midiWarningHidden:
        "Предупреждение об отсутствующем MIDI-устройстве больше не будет показываться.",
    },
  },
};

export default messages;
