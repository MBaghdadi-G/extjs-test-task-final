Ext.onReady(function() {
    // login form
    var loginForm = Ext.create('Ext.form.Panel', {
        title: 'Вход',
        width: 300,
        bodyPadding: 10,
        renderTo: Ext.getBody(),
        defaultType: 'textfield',
        items: [{
            fieldLabel: 'Логин',
            name: 'username',
            allowBlank: false
        }, {
            fieldLabel: 'Пароль',
            name: 'password',
            inputType: 'password',
            allowBlank: false
        }],
        buttons: [{
            text: 'Вход',
            handler: function() {
                var form = this.up('form').getForm();
                var values = form.getValues();

                if (values.username === 'admin' && values.password === 'padmin') {
                    Ext.Msg.alert('Успех', 'Добро пожаловать!');
                    loginForm.hide();
                    showMainWindow();
                } else {
                    Ext.Msg.alert('Ошибка', 'Неверный логин или пароль');
                }
            }
        }]
    });

    // main window
    function showMainWindow() {
        var tabPanel = Ext.create('Ext.tab.Panel', {
            region: 'center',
            items: []
        });

        Ext.create('Ext.container.Viewport', {
            layout: 'border',
            items: [{
                region: 'north',
                xtype: 'toolbar',
                items: [{
                    text: 'Товары',
                    handler: function() {
                        openProductsTab(tabPanel);
                    }
                }, '->', {
                    text: 'Выход',
                    handler: function() {
                        Ext.getCmp('mainViewport').destroy();
                        loginForm.getForm().reset();
                        loginForm.show();
                    }
                }]
            }, tabPanel],
            id: 'mainViewport'
        });
    }

    // tab with products
    function openProductsTab(tabPanel) {
        var store = Ext.create('Ext.data.Store', {
            fields: ['id', 'name', 'desc', 'price', 'qty'],
            data: [
                {id: 1, name: 'Ноутбук', desc: 'Игровой ноутбук', price: 1200.5, qty: 5},
                {id: 2, name: 'Телефон', desc: 'Смартфон', price: 800.0, qty: 0},
                {id: 3, name: 'Планшет', desc: 'Ультратонкий', price: 450.25, qty: 3}
            ]
        });

        var grid = Ext.create('Ext.grid.Panel', {
            title: 'Товары',
            store: store,
            columns: [
                {text: 'ID', dataIndex: 'id'},
                {text: 'Имя', dataIndex: 'name', flex: 1,
                    renderer: function(value, meta, record) {
                        return '<a href="#">' + value + '</a>';
                    }
                },
                {text: 'Описание', dataIndex: 'desc', flex: 2},
                {text: 'Цена', dataIndex: 'price'},
                {text: 'Кол-во', dataIndex: 'qty',
                    renderer: function(value, meta) {
                        if (value === 0) {
                            meta.style = "background-color:red; color:white;";
                        }
                        return value;
                    }
                }
            ],
            listeners: {
                cellclick: function(grid, td, cellIndex, record) {
                    if (cellIndex === 1) { // Клик по колонке "Имя"
                        openProductCard(record);
                    }
                }
            }
        });

        tabPanel.add(grid);
        tabPanel.setActiveTab(grid);
    }

    // 
    function openProductCard(record) {
        var form = Ext.create('Ext.form.Panel', {
            bodyPadding: 10,
            defaultType: 'textfield',
            items: [{
                fieldLabel: 'Имя',
                name: 'name',
                value: record.get('name'),
                readOnly: true
            }, {
                fieldLabel: 'Описание',
                name: 'desc',
                value: record.get('desc'),
                readOnly: true
            }, {
                fieldLabel: 'Цена',
                name: 'price',
                value: record.get('price'),
                xtype: 'numberfield',
                minValue: 0
            }, {
                fieldLabel: 'Кол-во',
                name: 'qty',
                value: record.get('qty'),
                xtype: 'numberfield',
                minValue: 0,
                allowDecimals: false
            }],
            buttons: [{
                text: 'Сохранить',
                handler: function() {
                    var values = form.getValues();
                    if (values.price != record.get('price') || values.qty != record.get('qty')) {
                        Ext.Msg.confirm('Подтверждение', 'Сохранить изменения?', function(btn) {
                            if (btn === 'yes') {
                                record.set(values);
                                win.close();
                            }
                        });
                    } else {
                        win.close();
                    }
                }
            }, {
                text: 'Отмена',
                handler: function() { win.close(); }
            }]
        });

        var win = Ext.create('Ext.window.Window', {
            title: 'Карточка товара',
            modal: true,
            items: form,
            width: 400
        });

        win.show();
    }
});
