import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '9ad27248e5d2425d82e138ed37c2af32'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '791b0cfb8bcb44478d551fe0afb4f428'
                    }
                    'palomar-theme.css': {
                        table: 'sys_ux_theme_asset'
                        id: '88478fca945b474ab8a11492ae67554e'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact'
                        id: '04c2119f4e4040cd837a28e7a10d87ce'
                        key: {
                            name: 'x_2352902_palscan_palomar_scanner_simple.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '12f4f87076404e5990d298a974e515f8'
                        deleted: true
                        key: {
                            application_file: '6b188c5765f04de482ec9c24352db64b'
                            source_artifact: 'd4efd50c30224e34a7f4812371777035'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '19961b8d44624ef9ab82d32f942c79b7'
                        key: {
                            application_file: 'e1d3fb84b61644298a1fdabd92db2716'
                            source_artifact: '04c2119f4e4040cd837a28e7a10d87ce'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '309fcdb4f10947aaa9ae5fbc0bf86595'
                        deleted: true
                        key: {
                            application_file: 'a8efabfbb8e441a88f7e589078665d07'
                            source_artifact: 'd4efd50c30224e34a7f4812371777035'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '428cab0fa66b46c19e5067b6216cd98c'
                        deleted: true
                        key: {
                            application_file: 'e1d3fb84b61644298a1fdabd92db2716'
                            source_artifact: 'd4efd50c30224e34a7f4812371777035'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '57fc227fe8664c9fb700cb61f48f8707'
                        key: {
                            name: 'x_2352902_palscan/vendor-react-dom--55da69dc'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '590d418ca16f473891e81ca05d10cfb9'
                        key: {
                            application_file: '6b188c5765f04de482ec9c24352db64b'
                            source_artifact: '04c2119f4e4040cd837a28e7a10d87ce'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '5dc996145c084a3fb0127e72b2d8adaf'
                        key: {
                            application_file: '78ab4bf824f042d2ac3ebd5ddd345e69'
                            source_artifact: '04c2119f4e4040cd837a28e7a10d87ce'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '6b188c5765f04de482ec9c24352db64b'
                        key: {
                            name: 'x_2352902_palscan/main.js.map'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '78ab4bf824f042d2ac3ebd5ddd345e69'
                        key: {
                            endpoint: 'x_2352902_palscan_palomar_scanner_simple.do'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'a8efabfbb8e441a88f7e589078665d07'
                        key: {
                            name: 'x_2352902_palscan/main'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'ace7b7c254064b68bee32e35d212cbf7'
                        deleted: true
                        key: {
                            application_file: 'cd5dda4ae7e34822a4861654a5b8ee79'
                            source_artifact: 'd4efd50c30224e34a7f4812371777035'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b658685efb2446fd817d7f2497a99e65'
                        key: {
                            application_file: 'a8efabfbb8e441a88f7e589078665d07'
                            source_artifact: '04c2119f4e4040cd837a28e7a10d87ce'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'cd5dda4ae7e34822a4861654a5b8ee79'
                        deleted: true
                        key: {
                            endpoint: 'x_2352902_palscan_incident_manager.do'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'd4efd50c30224e34a7f4812371777035'
                        deleted: true
                        key: {
                            name: 'x_2352902_palscan_incident_manager.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'e1d3fb84b61644298a1fdabd92db2716'
                        key: {
                            name: 'x_2352902_palscan/vendor-react-dom--55da69dc.js.map'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e64440783ba8482594dd4108b48d7dc5'
                        key: {
                            application_file: '57fc227fe8664c9fb700cb61f48f8707'
                            source_artifact: '04c2119f4e4040cd837a28e7a10d87ce'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e981c952c70d4b2bb9237f945d5adc87'
                        deleted: true
                        key: {
                            application_file: '57fc227fe8664c9fb700cb61f48f8707'
                            source_artifact: 'd4efd50c30224e34a7f4812371777035'
                        }
                    },
                ]
            }
        }
    }
}
