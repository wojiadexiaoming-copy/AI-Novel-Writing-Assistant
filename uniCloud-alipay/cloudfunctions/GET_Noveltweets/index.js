'use strict';
const crypto = require('crypto');

exports.main = async (event, context) => {
    console.log('event : ', event);

    const db = uniCloud.database();
    const _ = db.command;

    // 服务器端的密钥
    const SECRET_KEY = 'pat_41QbxmbM8SslwX2mwS95ig52ZHcqVb8t69siIcZT1BKulrfACc70DHZBayY78HPZ';

    try {
        // 解析请求体
        let requestBody = event.body;
        console.log('Raw request body: ', requestBody);

        if (typeof requestBody === 'string') {
            requestBody = JSON.parse(requestBody);
            console.log('Parsed request body: ', requestBody);
        }

        // 获取客户端提交的令牌
        const submittedToken = requestBody.token;

        if (!submittedToken) {
            return {
                status: "error",
                message: "No token provided",
                contact_phone: "1576129288", // 默认联系方式
                imageBase64: [] // 默认空图片数组
            };
        }

        // 查询 Noveltweets 集合
        console.log('Querying Noveltweets for token: ', submittedToken);
        const result = await db.collection('Noveltweets')
            .where({
                Authorization: _.eq(submittedToken)
            })
            .get();

        console.log('Query result: ', result);

        if (result.data && result.data.length > 0) {
            // 验证通过
            const tokenData = result.data[0];
            const expiration = tokenData.time;
            const contact_phone = tokenData.contact_phone || "1576129288";
            const imageBase64 = tokenData.imageBase64 || [];

            // 生成签名
            const timestamp = Date.now();
            const signature = crypto.createHmac('sha256', SECRET_KEY)
                .update(`${submittedToken}|${timestamp}`)
                .digest('hex');

            return {
                status: "success",
                message: "Token is valid",
                expiration: expiration,
                signature: signature,
                timestamp: timestamp,
                contact_phone: contact_phone,
                imageBase64: imageBase64
            };
        } else {
            // 验证失败，获取默认记录
            const defaultResult = await db.collection('Noveltweets')
                .where({
                    is_default: true // 假设有默认记录标识
                })
                .limit(1)
                .get();

            let contact_phone = "1576129288";
            let imageBase64 = [];

            if (defaultResult.data && defaultResult.data.length > 0) {
                contact_phone = defaultResult.data[0].contact_phone || contact_phone;
                imageBase64 = defaultResult.data[0].imageBase64 || imageBase64;
            }

            return {
                status: "fail",
                message: "Invalid token, please purchase",
                contact_phone: contact_phone,
                imageBase64: imageBase64 // 返回图片数组
            };
        }

    } catch (e) {
        console.error('Error in function: ', e);
        return {
            status: "error",
            message: "Database query failed: " + e.message,
            contact_phone: "1576129288",
            imageBase64: []
        };
    }
};