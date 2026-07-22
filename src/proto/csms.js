/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
"use strict";

var $protobuf = require("protobufjs/minimal");

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.pbcommon = (function() {

    /**
     * Namespace pbcommon.
     * @exports pbcommon
     * @namespace
     */
    var pbcommon = {};

    /**
     * EnumCode enum.
     * @name pbcommon.EnumCode
     * @enum {number}
     * @property {number} None=0 None value
     * @property {number} Success=200 Success value
     * @property {number} Forbidden=403 Forbidden value
     * @property {number} Fail=500 Fail value
     * @property {number} Unknown=501 Unknown value
     * @property {number} Internal=502 Internal value
     * @property {number} Invalid=503 Invalid value
     * @property {number} InvalidParam=504 InvalidParam value
     * @property {number} ParamError=505 ParamError value
     * @property {number} TooManyRequests=511 TooManyRequests value
     * @property {number} FindError=1001 FindError value
     * @property {number} CreateError=1002 CreateError value
     * @property {number} DeleteError=1003 DeleteError value
     * @property {number} UpdateError=1004 UpdateError value
     * @property {number} InvalidToken=2002 InvalidToken value
     * @property {number} InvalidSign=2003 InvalidSign value
     * @property {number} NotLogin=2004 NotLogin value
     * @property {number} LoginTimeout=2005 LoginTimeout value
     * @property {number} LoginError=2006 LoginError value
     * @property {number} LoginForbidden=2007 LoginForbidden value
     * @property {number} LoginExpired=2008 LoginExpired value
     * @property {number} LoginInvalid=2009 LoginInvalid value
     * @property {number} LoginInvalidPassword=2010 LoginInvalidPassword value
     * @property {number} LoginInvalidUsername=2011 LoginInvalidUsername value
     * @property {number} LoginInvalidEmail=2012 LoginInvalidEmail value
     * @property {number} LoginInvalidPhone=2013 LoginInvalidPhone value
     * @property {number} LoginInvalidUsernameOrEmail=2014 LoginInvalidUsernameOrEmail value
     * @property {number} LoginSocketRepeat=2015 LoginSocketRepeat value
     * @property {number} RoleIsNotExist=3001 RoleIsNotExist value
     * @property {number} UserIsExist=3002 UserIsExist value
     * @property {number} UserIsBan=3003 UserIsBan value
     * @property {number} TalkIsBan=5001 TalkIsBan value
     * @property {number} EnterRoomErr=5002 EnterRoomErr value
     * @property {number} HalaChatNeedBuy=10001 HalaChatNeedBuy value
     * @property {number} HalaPriceOutRange=10002 HalaPriceOutRange value
     * @property {number} GamePhaseNotMatch=20001 GamePhaseNotMatch value
     * @property {number} GameNotStarted=20002 GameNotStarted value
     * @property {number} InsufficientBalance=20003 InsufficientBalance value
     */
    pbcommon.EnumCode = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "None"] = 0;
        values[valuesById[200] = "Success"] = 200;
        values[valuesById[403] = "Forbidden"] = 403;
        values[valuesById[500] = "Fail"] = 500;
        values[valuesById[501] = "Unknown"] = 501;
        values[valuesById[502] = "Internal"] = 502;
        values[valuesById[503] = "Invalid"] = 503;
        values[valuesById[504] = "InvalidParam"] = 504;
        values[valuesById[505] = "ParamError"] = 505;
        values[valuesById[511] = "TooManyRequests"] = 511;
        values[valuesById[1001] = "FindError"] = 1001;
        values[valuesById[1002] = "CreateError"] = 1002;
        values[valuesById[1003] = "DeleteError"] = 1003;
        values[valuesById[1004] = "UpdateError"] = 1004;
        values[valuesById[2002] = "InvalidToken"] = 2002;
        values[valuesById[2003] = "InvalidSign"] = 2003;
        values[valuesById[2004] = "NotLogin"] = 2004;
        values[valuesById[2005] = "LoginTimeout"] = 2005;
        values[valuesById[2006] = "LoginError"] = 2006;
        values[valuesById[2007] = "LoginForbidden"] = 2007;
        values[valuesById[2008] = "LoginExpired"] = 2008;
        values[valuesById[2009] = "LoginInvalid"] = 2009;
        values[valuesById[2010] = "LoginInvalidPassword"] = 2010;
        values[valuesById[2011] = "LoginInvalidUsername"] = 2011;
        values[valuesById[2012] = "LoginInvalidEmail"] = 2012;
        values[valuesById[2013] = "LoginInvalidPhone"] = 2013;
        values[valuesById[2014] = "LoginInvalidUsernameOrEmail"] = 2014;
        values[valuesById[2015] = "LoginSocketRepeat"] = 2015;
        values[valuesById[3001] = "RoleIsNotExist"] = 3001;
        values[valuesById[3002] = "UserIsExist"] = 3002;
        values[valuesById[3003] = "UserIsBan"] = 3003;
        values[valuesById[5001] = "TalkIsBan"] = 5001;
        values[valuesById[5002] = "EnterRoomErr"] = 5002;
        values[valuesById[10001] = "HalaChatNeedBuy"] = 10001;
        values[valuesById[10002] = "HalaPriceOutRange"] = 10002;
        values[valuesById[20001] = "GamePhaseNotMatch"] = 20001;
        values[valuesById[20002] = "GameNotStarted"] = 20002;
        values[valuesById[20003] = "InsufficientBalance"] = 20003;
        return values;
    })();

    pbcommon.CommonResult = (function() {

        /**
         * Properties of a CommonResult.
         * @memberof pbcommon
         * @interface ICommonResult
         * @property {pbcommon.EnumCode|null} [code] CommonResult code
         * @property {string|null} [msg] CommonResult msg
         * @property {number|null} [subCode] CommonResult subCode
         */

        /**
         * Constructs a new CommonResult.
         * @memberof pbcommon
         * @classdesc Represents a CommonResult.
         * @implements ICommonResult
         * @constructor
         * @param {pbcommon.ICommonResult=} [properties] Properties to set
         */
        function CommonResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CommonResult code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbcommon.CommonResult
         * @instance
         */
        CommonResult.prototype.code = 0;

        /**
         * CommonResult msg.
         * @member {string} msg
         * @memberof pbcommon.CommonResult
         * @instance
         */
        CommonResult.prototype.msg = "";

        /**
         * CommonResult subCode.
         * @member {number} subCode
         * @memberof pbcommon.CommonResult
         * @instance
         */
        CommonResult.prototype.subCode = 0;

        /**
         * Creates a new CommonResult instance using the specified properties.
         * @function create
         * @memberof pbcommon.CommonResult
         * @static
         * @param {pbcommon.ICommonResult=} [properties] Properties to set
         * @returns {pbcommon.CommonResult} CommonResult instance
         */
        CommonResult.create = function create(properties) {
            return new CommonResult(properties);
        };

        /**
         * Encodes the specified CommonResult message. Does not implicitly {@link pbcommon.CommonResult.verify|verify} messages.
         * @function encode
         * @memberof pbcommon.CommonResult
         * @static
         * @param {pbcommon.ICommonResult} message CommonResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CommonResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.subCode != null && Object.hasOwnProperty.call(message, "subCode"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.subCode);
            return writer;
        };

        /**
         * Encodes the specified CommonResult message, length delimited. Does not implicitly {@link pbcommon.CommonResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbcommon.CommonResult
         * @static
         * @param {pbcommon.ICommonResult} message CommonResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CommonResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CommonResult message from the specified reader or buffer.
         * @function decode
         * @memberof pbcommon.CommonResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbcommon.CommonResult} CommonResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CommonResult.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbcommon.CommonResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.msg = reader.string();
                        break;
                    }
                case 3: {
                        message.subCode = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CommonResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbcommon.CommonResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbcommon.CommonResult} CommonResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CommonResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CommonResult message.
         * @function verify
         * @memberof pbcommon.CommonResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CommonResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.code != null && message.hasOwnProperty("code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 200:
                case 403:
                case 500:
                case 501:
                case 502:
                case 503:
                case 504:
                case 505:
                case 511:
                case 1001:
                case 1002:
                case 1003:
                case 1004:
                case 2002:
                case 2003:
                case 2004:
                case 2005:
                case 2006:
                case 2007:
                case 2008:
                case 2009:
                case 2010:
                case 2011:
                case 2012:
                case 2013:
                case 2014:
                case 2015:
                case 3001:
                case 3002:
                case 3003:
                case 5001:
                case 5002:
                case 10001:
                case 10002:
                case 20001:
                case 20002:
                case 20003:
                    break;
                }
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.subCode != null && message.hasOwnProperty("subCode"))
                if (!$util.isInteger(message.subCode))
                    return "subCode: integer expected";
            return null;
        };

        /**
         * Creates a CommonResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbcommon.CommonResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbcommon.CommonResult} CommonResult
         */
        CommonResult.fromObject = function fromObject(object) {
            if (object instanceof $root.pbcommon.CommonResult)
                return object;
            var message = new $root.pbcommon.CommonResult();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "None":
            case 0:
                message.code = 0;
                break;
            case "Success":
            case 200:
                message.code = 200;
                break;
            case "Forbidden":
            case 403:
                message.code = 403;
                break;
            case "Fail":
            case 500:
                message.code = 500;
                break;
            case "Unknown":
            case 501:
                message.code = 501;
                break;
            case "Internal":
            case 502:
                message.code = 502;
                break;
            case "Invalid":
            case 503:
                message.code = 503;
                break;
            case "InvalidParam":
            case 504:
                message.code = 504;
                break;
            case "ParamError":
            case 505:
                message.code = 505;
                break;
            case "TooManyRequests":
            case 511:
                message.code = 511;
                break;
            case "FindError":
            case 1001:
                message.code = 1001;
                break;
            case "CreateError":
            case 1002:
                message.code = 1002;
                break;
            case "DeleteError":
            case 1003:
                message.code = 1003;
                break;
            case "UpdateError":
            case 1004:
                message.code = 1004;
                break;
            case "InvalidToken":
            case 2002:
                message.code = 2002;
                break;
            case "InvalidSign":
            case 2003:
                message.code = 2003;
                break;
            case "NotLogin":
            case 2004:
                message.code = 2004;
                break;
            case "LoginTimeout":
            case 2005:
                message.code = 2005;
                break;
            case "LoginError":
            case 2006:
                message.code = 2006;
                break;
            case "LoginForbidden":
            case 2007:
                message.code = 2007;
                break;
            case "LoginExpired":
            case 2008:
                message.code = 2008;
                break;
            case "LoginInvalid":
            case 2009:
                message.code = 2009;
                break;
            case "LoginInvalidPassword":
            case 2010:
                message.code = 2010;
                break;
            case "LoginInvalidUsername":
            case 2011:
                message.code = 2011;
                break;
            case "LoginInvalidEmail":
            case 2012:
                message.code = 2012;
                break;
            case "LoginInvalidPhone":
            case 2013:
                message.code = 2013;
                break;
            case "LoginInvalidUsernameOrEmail":
            case 2014:
                message.code = 2014;
                break;
            case "LoginSocketRepeat":
            case 2015:
                message.code = 2015;
                break;
            case "RoleIsNotExist":
            case 3001:
                message.code = 3001;
                break;
            case "UserIsExist":
            case 3002:
                message.code = 3002;
                break;
            case "UserIsBan":
            case 3003:
                message.code = 3003;
                break;
            case "TalkIsBan":
            case 5001:
                message.code = 5001;
                break;
            case "EnterRoomErr":
            case 5002:
                message.code = 5002;
                break;
            case "HalaChatNeedBuy":
            case 10001:
                message.code = 10001;
                break;
            case "HalaPriceOutRange":
            case 10002:
                message.code = 10002;
                break;
            case "GamePhaseNotMatch":
            case 20001:
                message.code = 20001;
                break;
            case "GameNotStarted":
            case 20002:
                message.code = 20002;
                break;
            case "InsufficientBalance":
            case 20003:
                message.code = 20003;
                break;
            }
            if (object.msg != null)
                message.msg = String(object.msg);
            if (object.subCode != null)
                message.subCode = object.subCode | 0;
            return message;
        };

        /**
         * Creates a plain object from a CommonResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbcommon.CommonResult
         * @static
         * @param {pbcommon.CommonResult} message CommonResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CommonResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
                object.subCode = 0;
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.subCode != null && message.hasOwnProperty("subCode"))
                object.subCode = message.subCode;
            return object;
        };

        /**
         * Converts this CommonResult to JSON.
         * @function toJSON
         * @memberof pbcommon.CommonResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CommonResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CommonResult
         * @function getTypeUrl
         * @memberof pbcommon.CommonResult
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CommonResult.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbcommon.CommonResult";
        };

        return CommonResult;
    })();

    pbcommon.IdArgs = (function() {

        /**
         * Properties of an IdArgs.
         * @memberof pbcommon
         * @interface IIdArgs
         * @property {number|Long|null} [id] IdArgs id
         * @property {string|null} [idStr] IdArgs idStr
         * @property {Array.<number|Long>|null} [ids] IdArgs ids
         * @property {Array.<string>|null} [idStrs] IdArgs idStrs
         */

        /**
         * Constructs a new IdArgs.
         * @memberof pbcommon
         * @classdesc Represents an IdArgs.
         * @implements IIdArgs
         * @constructor
         * @param {pbcommon.IIdArgs=} [properties] Properties to set
         */
        function IdArgs(properties) {
            this.ids = [];
            this.idStrs = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * IdArgs id.
         * @member {number|Long} id
         * @memberof pbcommon.IdArgs
         * @instance
         */
        IdArgs.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * IdArgs idStr.
         * @member {string} idStr
         * @memberof pbcommon.IdArgs
         * @instance
         */
        IdArgs.prototype.idStr = "";

        /**
         * IdArgs ids.
         * @member {Array.<number|Long>} ids
         * @memberof pbcommon.IdArgs
         * @instance
         */
        IdArgs.prototype.ids = $util.emptyArray;

        /**
         * IdArgs idStrs.
         * @member {Array.<string>} idStrs
         * @memberof pbcommon.IdArgs
         * @instance
         */
        IdArgs.prototype.idStrs = $util.emptyArray;

        /**
         * Creates a new IdArgs instance using the specified properties.
         * @function create
         * @memberof pbcommon.IdArgs
         * @static
         * @param {pbcommon.IIdArgs=} [properties] Properties to set
         * @returns {pbcommon.IdArgs} IdArgs instance
         */
        IdArgs.create = function create(properties) {
            return new IdArgs(properties);
        };

        /**
         * Encodes the specified IdArgs message. Does not implicitly {@link pbcommon.IdArgs.verify|verify} messages.
         * @function encode
         * @memberof pbcommon.IdArgs
         * @static
         * @param {pbcommon.IIdArgs} message IdArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IdArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.idStr != null && Object.hasOwnProperty.call(message, "idStr"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.idStr);
            if (message.ids != null && message.ids.length) {
                writer.uint32(/* id 3, wireType 2 =*/26).fork();
                for (var i = 0; i < message.ids.length; ++i)
                    writer.int64(message.ids[i]);
                writer.ldelim();
            }
            if (message.idStrs != null && message.idStrs.length)
                for (var i = 0; i < message.idStrs.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.idStrs[i]);
            return writer;
        };

        /**
         * Encodes the specified IdArgs message, length delimited. Does not implicitly {@link pbcommon.IdArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbcommon.IdArgs
         * @static
         * @param {pbcommon.IIdArgs} message IdArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IdArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an IdArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbcommon.IdArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbcommon.IdArgs} IdArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IdArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbcommon.IdArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.idStr = reader.string();
                        break;
                    }
                case 3: {
                        if (!(message.ids && message.ids.length))
                            message.ids = [];
                        if ((tag & 7) === 2) {
                            var end2 = reader.uint32() + reader.pos;
                            while (reader.pos < end2)
                                message.ids.push(reader.int64());
                        } else
                            message.ids.push(reader.int64());
                        break;
                    }
                case 4: {
                        if (!(message.idStrs && message.idStrs.length))
                            message.idStrs = [];
                        message.idStrs.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an IdArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbcommon.IdArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbcommon.IdArgs} IdArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IdArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an IdArgs message.
         * @function verify
         * @memberof pbcommon.IdArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        IdArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.idStr != null && message.hasOwnProperty("idStr"))
                if (!$util.isString(message.idStr))
                    return "idStr: string expected";
            if (message.ids != null && message.hasOwnProperty("ids")) {
                if (!Array.isArray(message.ids))
                    return "ids: array expected";
                for (var i = 0; i < message.ids.length; ++i)
                    if (!$util.isInteger(message.ids[i]) && !(message.ids[i] && $util.isInteger(message.ids[i].low) && $util.isInteger(message.ids[i].high)))
                        return "ids: integer|Long[] expected";
            }
            if (message.idStrs != null && message.hasOwnProperty("idStrs")) {
                if (!Array.isArray(message.idStrs))
                    return "idStrs: array expected";
                for (var i = 0; i < message.idStrs.length; ++i)
                    if (!$util.isString(message.idStrs[i]))
                        return "idStrs: string[] expected";
            }
            return null;
        };

        /**
         * Creates an IdArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbcommon.IdArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbcommon.IdArgs} IdArgs
         */
        IdArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbcommon.IdArgs)
                return object;
            var message = new $root.pbcommon.IdArgs();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.idStr != null)
                message.idStr = String(object.idStr);
            if (object.ids) {
                if (!Array.isArray(object.ids))
                    throw TypeError(".pbcommon.IdArgs.ids: array expected");
                message.ids = [];
                for (var i = 0; i < object.ids.length; ++i)
                    if ($util.Long)
                        (message.ids[i] = $util.Long.fromValue(object.ids[i])).unsigned = false;
                    else if (typeof object.ids[i] === "string")
                        message.ids[i] = parseInt(object.ids[i], 10);
                    else if (typeof object.ids[i] === "number")
                        message.ids[i] = object.ids[i];
                    else if (typeof object.ids[i] === "object")
                        message.ids[i] = new $util.LongBits(object.ids[i].low >>> 0, object.ids[i].high >>> 0).toNumber();
            }
            if (object.idStrs) {
                if (!Array.isArray(object.idStrs))
                    throw TypeError(".pbcommon.IdArgs.idStrs: array expected");
                message.idStrs = [];
                for (var i = 0; i < object.idStrs.length; ++i)
                    message.idStrs[i] = String(object.idStrs[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from an IdArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbcommon.IdArgs
         * @static
         * @param {pbcommon.IdArgs} message IdArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        IdArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.ids = [];
                object.idStrs = [];
            }
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.idStr = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.idStr != null && message.hasOwnProperty("idStr"))
                object.idStr = message.idStr;
            if (message.ids && message.ids.length) {
                object.ids = [];
                for (var j = 0; j < message.ids.length; ++j)
                    if (typeof message.ids[j] === "number")
                        object.ids[j] = options.longs === String ? String(message.ids[j]) : message.ids[j];
                    else
                        object.ids[j] = options.longs === String ? $util.Long.prototype.toString.call(message.ids[j]) : options.longs === Number ? new $util.LongBits(message.ids[j].low >>> 0, message.ids[j].high >>> 0).toNumber() : message.ids[j];
            }
            if (message.idStrs && message.idStrs.length) {
                object.idStrs = [];
                for (var j = 0; j < message.idStrs.length; ++j)
                    object.idStrs[j] = message.idStrs[j];
            }
            return object;
        };

        /**
         * Converts this IdArgs to JSON.
         * @function toJSON
         * @memberof pbcommon.IdArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        IdArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for IdArgs
         * @function getTypeUrl
         * @memberof pbcommon.IdArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        IdArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbcommon.IdArgs";
        };

        return IdArgs;
    })();

    pbcommon.PageInfo = (function() {

        /**
         * Properties of a PageInfo.
         * @memberof pbcommon
         * @interface IPageInfo
         * @property {number|null} [page] PageInfo page
         * @property {number|null} [pageSize] PageInfo pageSize
         */

        /**
         * Constructs a new PageInfo.
         * @memberof pbcommon
         * @classdesc Represents a PageInfo.
         * @implements IPageInfo
         * @constructor
         * @param {pbcommon.IPageInfo=} [properties] Properties to set
         */
        function PageInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PageInfo page.
         * @member {number} page
         * @memberof pbcommon.PageInfo
         * @instance
         */
        PageInfo.prototype.page = 0;

        /**
         * PageInfo pageSize.
         * @member {number} pageSize
         * @memberof pbcommon.PageInfo
         * @instance
         */
        PageInfo.prototype.pageSize = 0;

        /**
         * Creates a new PageInfo instance using the specified properties.
         * @function create
         * @memberof pbcommon.PageInfo
         * @static
         * @param {pbcommon.IPageInfo=} [properties] Properties to set
         * @returns {pbcommon.PageInfo} PageInfo instance
         */
        PageInfo.create = function create(properties) {
            return new PageInfo(properties);
        };

        /**
         * Encodes the specified PageInfo message. Does not implicitly {@link pbcommon.PageInfo.verify|verify} messages.
         * @function encode
         * @memberof pbcommon.PageInfo
         * @static
         * @param {pbcommon.IPageInfo} message PageInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PageInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.page != null && Object.hasOwnProperty.call(message, "page"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.page);
            if (message.pageSize != null && Object.hasOwnProperty.call(message, "pageSize"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.pageSize);
            return writer;
        };

        /**
         * Encodes the specified PageInfo message, length delimited. Does not implicitly {@link pbcommon.PageInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbcommon.PageInfo
         * @static
         * @param {pbcommon.IPageInfo} message PageInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PageInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PageInfo message from the specified reader or buffer.
         * @function decode
         * @memberof pbcommon.PageInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbcommon.PageInfo} PageInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PageInfo.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbcommon.PageInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.page = reader.int32();
                        break;
                    }
                case 2: {
                        message.pageSize = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PageInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbcommon.PageInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbcommon.PageInfo} PageInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PageInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PageInfo message.
         * @function verify
         * @memberof pbcommon.PageInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PageInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.page != null && message.hasOwnProperty("page"))
                if (!$util.isInteger(message.page))
                    return "page: integer expected";
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                if (!$util.isInteger(message.pageSize))
                    return "pageSize: integer expected";
            return null;
        };

        /**
         * Creates a PageInfo message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbcommon.PageInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbcommon.PageInfo} PageInfo
         */
        PageInfo.fromObject = function fromObject(object) {
            if (object instanceof $root.pbcommon.PageInfo)
                return object;
            var message = new $root.pbcommon.PageInfo();
            if (object.page != null)
                message.page = object.page | 0;
            if (object.pageSize != null)
                message.pageSize = object.pageSize | 0;
            return message;
        };

        /**
         * Creates a plain object from a PageInfo message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbcommon.PageInfo
         * @static
         * @param {pbcommon.PageInfo} message PageInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PageInfo.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.page = 0;
                object.pageSize = 0;
            }
            if (message.page != null && message.hasOwnProperty("page"))
                object.page = message.page;
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                object.pageSize = message.pageSize;
            return object;
        };

        /**
         * Converts this PageInfo to JSON.
         * @function toJSON
         * @memberof pbcommon.PageInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PageInfo.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PageInfo
         * @function getTypeUrl
         * @memberof pbcommon.PageInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PageInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbcommon.PageInfo";
        };

        return PageInfo;
    })();

    pbcommon.IdArgsWithPageInfo = (function() {

        /**
         * Properties of an IdArgsWithPageInfo.
         * @memberof pbcommon
         * @interface IIdArgsWithPageInfo
         * @property {pbcommon.IIdArgs|null} [idArgs] IdArgsWithPageInfo idArgs
         * @property {pbcommon.IPageInfo|null} [pageInfo] IdArgsWithPageInfo pageInfo
         */

        /**
         * Constructs a new IdArgsWithPageInfo.
         * @memberof pbcommon
         * @classdesc Represents an IdArgsWithPageInfo.
         * @implements IIdArgsWithPageInfo
         * @constructor
         * @param {pbcommon.IIdArgsWithPageInfo=} [properties] Properties to set
         */
        function IdArgsWithPageInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * IdArgsWithPageInfo idArgs.
         * @member {pbcommon.IIdArgs|null|undefined} idArgs
         * @memberof pbcommon.IdArgsWithPageInfo
         * @instance
         */
        IdArgsWithPageInfo.prototype.idArgs = null;

        /**
         * IdArgsWithPageInfo pageInfo.
         * @member {pbcommon.IPageInfo|null|undefined} pageInfo
         * @memberof pbcommon.IdArgsWithPageInfo
         * @instance
         */
        IdArgsWithPageInfo.prototype.pageInfo = null;

        /**
         * Creates a new IdArgsWithPageInfo instance using the specified properties.
         * @function create
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {pbcommon.IIdArgsWithPageInfo=} [properties] Properties to set
         * @returns {pbcommon.IdArgsWithPageInfo} IdArgsWithPageInfo instance
         */
        IdArgsWithPageInfo.create = function create(properties) {
            return new IdArgsWithPageInfo(properties);
        };

        /**
         * Encodes the specified IdArgsWithPageInfo message. Does not implicitly {@link pbcommon.IdArgsWithPageInfo.verify|verify} messages.
         * @function encode
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {pbcommon.IIdArgsWithPageInfo} message IdArgsWithPageInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IdArgsWithPageInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.idArgs != null && Object.hasOwnProperty.call(message, "idArgs"))
                $root.pbcommon.IdArgs.encode(message.idArgs, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.pageInfo != null && Object.hasOwnProperty.call(message, "pageInfo"))
                $root.pbcommon.PageInfo.encode(message.pageInfo, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified IdArgsWithPageInfo message, length delimited. Does not implicitly {@link pbcommon.IdArgsWithPageInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {pbcommon.IIdArgsWithPageInfo} message IdArgsWithPageInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IdArgsWithPageInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an IdArgsWithPageInfo message from the specified reader or buffer.
         * @function decode
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbcommon.IdArgsWithPageInfo} IdArgsWithPageInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IdArgsWithPageInfo.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbcommon.IdArgsWithPageInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.idArgs = $root.pbcommon.IdArgs.decode(reader, reader.uint32());
                        break;
                    }
                case 2: {
                        message.pageInfo = $root.pbcommon.PageInfo.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an IdArgsWithPageInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbcommon.IdArgsWithPageInfo} IdArgsWithPageInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IdArgsWithPageInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an IdArgsWithPageInfo message.
         * @function verify
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        IdArgsWithPageInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.idArgs != null && message.hasOwnProperty("idArgs")) {
                var error = $root.pbcommon.IdArgs.verify(message.idArgs);
                if (error)
                    return "idArgs." + error;
            }
            if (message.pageInfo != null && message.hasOwnProperty("pageInfo")) {
                var error = $root.pbcommon.PageInfo.verify(message.pageInfo);
                if (error)
                    return "pageInfo." + error;
            }
            return null;
        };

        /**
         * Creates an IdArgsWithPageInfo message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbcommon.IdArgsWithPageInfo} IdArgsWithPageInfo
         */
        IdArgsWithPageInfo.fromObject = function fromObject(object) {
            if (object instanceof $root.pbcommon.IdArgsWithPageInfo)
                return object;
            var message = new $root.pbcommon.IdArgsWithPageInfo();
            if (object.idArgs != null) {
                if (typeof object.idArgs !== "object")
                    throw TypeError(".pbcommon.IdArgsWithPageInfo.idArgs: object expected");
                message.idArgs = $root.pbcommon.IdArgs.fromObject(object.idArgs);
            }
            if (object.pageInfo != null) {
                if (typeof object.pageInfo !== "object")
                    throw TypeError(".pbcommon.IdArgsWithPageInfo.pageInfo: object expected");
                message.pageInfo = $root.pbcommon.PageInfo.fromObject(object.pageInfo);
            }
            return message;
        };

        /**
         * Creates a plain object from an IdArgsWithPageInfo message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {pbcommon.IdArgsWithPageInfo} message IdArgsWithPageInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        IdArgsWithPageInfo.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.idArgs = null;
                object.pageInfo = null;
            }
            if (message.idArgs != null && message.hasOwnProperty("idArgs"))
                object.idArgs = $root.pbcommon.IdArgs.toObject(message.idArgs, options);
            if (message.pageInfo != null && message.hasOwnProperty("pageInfo"))
                object.pageInfo = $root.pbcommon.PageInfo.toObject(message.pageInfo, options);
            return object;
        };

        /**
         * Converts this IdArgsWithPageInfo to JSON.
         * @function toJSON
         * @memberof pbcommon.IdArgsWithPageInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        IdArgsWithPageInfo.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for IdArgsWithPageInfo
         * @function getTypeUrl
         * @memberof pbcommon.IdArgsWithPageInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        IdArgsWithPageInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbcommon.IdArgsWithPageInfo";
        };

        return IdArgsWithPageInfo;
    })();

    pbcommon.Empty = (function() {

        /**
         * Properties of an Empty.
         * @memberof pbcommon
         * @interface IEmpty
         */

        /**
         * Constructs a new Empty.
         * @memberof pbcommon
         * @classdesc Represents an Empty.
         * @implements IEmpty
         * @constructor
         * @param {pbcommon.IEmpty=} [properties] Properties to set
         */
        function Empty(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new Empty instance using the specified properties.
         * @function create
         * @memberof pbcommon.Empty
         * @static
         * @param {pbcommon.IEmpty=} [properties] Properties to set
         * @returns {pbcommon.Empty} Empty instance
         */
        Empty.create = function create(properties) {
            return new Empty(properties);
        };

        /**
         * Encodes the specified Empty message. Does not implicitly {@link pbcommon.Empty.verify|verify} messages.
         * @function encode
         * @memberof pbcommon.Empty
         * @static
         * @param {pbcommon.IEmpty} message Empty message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Empty.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified Empty message, length delimited. Does not implicitly {@link pbcommon.Empty.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbcommon.Empty
         * @static
         * @param {pbcommon.IEmpty} message Empty message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Empty.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an Empty message from the specified reader or buffer.
         * @function decode
         * @memberof pbcommon.Empty
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbcommon.Empty} Empty
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Empty.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbcommon.Empty();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an Empty message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbcommon.Empty
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbcommon.Empty} Empty
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Empty.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an Empty message.
         * @function verify
         * @memberof pbcommon.Empty
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Empty.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates an Empty message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbcommon.Empty
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbcommon.Empty} Empty
         */
        Empty.fromObject = function fromObject(object) {
            if (object instanceof $root.pbcommon.Empty)
                return object;
            return new $root.pbcommon.Empty();
        };

        /**
         * Creates a plain object from an Empty message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbcommon.Empty
         * @static
         * @param {pbcommon.Empty} message Empty
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Empty.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this Empty to JSON.
         * @function toJSON
         * @memberof pbcommon.Empty
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Empty.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for Empty
         * @function getTypeUrl
         * @memberof pbcommon.Empty
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Empty.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbcommon.Empty";
        };

        return Empty;
    })();

    pbcommon.PrivilegeTip = (function() {

        /**
         * Properties of a PrivilegeTip.
         * @memberof pbcommon
         * @interface IPrivilegeTip
         * @property {string|null} [title] PrivilegeTip title
         * @property {string|null} [beginTime] PrivilegeTip beginTime
         * @property {number|Long|null} [duration] PrivilegeTip duration
         * @property {string|null} [reason] PrivilegeTip reason
         * @property {string|null} [deviceUuid] PrivilegeTip deviceUuid
         * @property {string|null} [endTime] PrivilegeTip endTime
         */

        /**
         * Constructs a new PrivilegeTip.
         * @memberof pbcommon
         * @classdesc Represents a PrivilegeTip.
         * @implements IPrivilegeTip
         * @constructor
         * @param {pbcommon.IPrivilegeTip=} [properties] Properties to set
         */
        function PrivilegeTip(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PrivilegeTip title.
         * @member {string} title
         * @memberof pbcommon.PrivilegeTip
         * @instance
         */
        PrivilegeTip.prototype.title = "";

        /**
         * PrivilegeTip beginTime.
         * @member {string} beginTime
         * @memberof pbcommon.PrivilegeTip
         * @instance
         */
        PrivilegeTip.prototype.beginTime = "";

        /**
         * PrivilegeTip duration.
         * @member {number|Long} duration
         * @memberof pbcommon.PrivilegeTip
         * @instance
         */
        PrivilegeTip.prototype.duration = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PrivilegeTip reason.
         * @member {string} reason
         * @memberof pbcommon.PrivilegeTip
         * @instance
         */
        PrivilegeTip.prototype.reason = "";

        /**
         * PrivilegeTip deviceUuid.
         * @member {string} deviceUuid
         * @memberof pbcommon.PrivilegeTip
         * @instance
         */
        PrivilegeTip.prototype.deviceUuid = "";

        /**
         * PrivilegeTip endTime.
         * @member {string} endTime
         * @memberof pbcommon.PrivilegeTip
         * @instance
         */
        PrivilegeTip.prototype.endTime = "";

        /**
         * Creates a new PrivilegeTip instance using the specified properties.
         * @function create
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {pbcommon.IPrivilegeTip=} [properties] Properties to set
         * @returns {pbcommon.PrivilegeTip} PrivilegeTip instance
         */
        PrivilegeTip.create = function create(properties) {
            return new PrivilegeTip(properties);
        };

        /**
         * Encodes the specified PrivilegeTip message. Does not implicitly {@link pbcommon.PrivilegeTip.verify|verify} messages.
         * @function encode
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {pbcommon.IPrivilegeTip} message PrivilegeTip message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PrivilegeTip.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.title != null && Object.hasOwnProperty.call(message, "title"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.title);
            if (message.beginTime != null && Object.hasOwnProperty.call(message, "beginTime"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.beginTime);
            if (message.duration != null && Object.hasOwnProperty.call(message, "duration"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.duration);
            if (message.reason != null && Object.hasOwnProperty.call(message, "reason"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.reason);
            if (message.deviceUuid != null && Object.hasOwnProperty.call(message, "deviceUuid"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.deviceUuid);
            if (message.endTime != null && Object.hasOwnProperty.call(message, "endTime"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.endTime);
            return writer;
        };

        /**
         * Encodes the specified PrivilegeTip message, length delimited. Does not implicitly {@link pbcommon.PrivilegeTip.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {pbcommon.IPrivilegeTip} message PrivilegeTip message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PrivilegeTip.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PrivilegeTip message from the specified reader or buffer.
         * @function decode
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbcommon.PrivilegeTip} PrivilegeTip
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PrivilegeTip.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbcommon.PrivilegeTip();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.title = reader.string();
                        break;
                    }
                case 2: {
                        message.beginTime = reader.string();
                        break;
                    }
                case 3: {
                        message.duration = reader.int64();
                        break;
                    }
                case 4: {
                        message.reason = reader.string();
                        break;
                    }
                case 5: {
                        message.deviceUuid = reader.string();
                        break;
                    }
                case 6: {
                        message.endTime = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PrivilegeTip message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbcommon.PrivilegeTip} PrivilegeTip
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PrivilegeTip.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PrivilegeTip message.
         * @function verify
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PrivilegeTip.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.title != null && message.hasOwnProperty("title"))
                if (!$util.isString(message.title))
                    return "title: string expected";
            if (message.beginTime != null && message.hasOwnProperty("beginTime"))
                if (!$util.isString(message.beginTime))
                    return "beginTime: string expected";
            if (message.duration != null && message.hasOwnProperty("duration"))
                if (!$util.isInteger(message.duration) && !(message.duration && $util.isInteger(message.duration.low) && $util.isInteger(message.duration.high)))
                    return "duration: integer|Long expected";
            if (message.reason != null && message.hasOwnProperty("reason"))
                if (!$util.isString(message.reason))
                    return "reason: string expected";
            if (message.deviceUuid != null && message.hasOwnProperty("deviceUuid"))
                if (!$util.isString(message.deviceUuid))
                    return "deviceUuid: string expected";
            if (message.endTime != null && message.hasOwnProperty("endTime"))
                if (!$util.isString(message.endTime))
                    return "endTime: string expected";
            return null;
        };

        /**
         * Creates a PrivilegeTip message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbcommon.PrivilegeTip} PrivilegeTip
         */
        PrivilegeTip.fromObject = function fromObject(object) {
            if (object instanceof $root.pbcommon.PrivilegeTip)
                return object;
            var message = new $root.pbcommon.PrivilegeTip();
            if (object.title != null)
                message.title = String(object.title);
            if (object.beginTime != null)
                message.beginTime = String(object.beginTime);
            if (object.duration != null)
                if ($util.Long)
                    (message.duration = $util.Long.fromValue(object.duration)).unsigned = false;
                else if (typeof object.duration === "string")
                    message.duration = parseInt(object.duration, 10);
                else if (typeof object.duration === "number")
                    message.duration = object.duration;
                else if (typeof object.duration === "object")
                    message.duration = new $util.LongBits(object.duration.low >>> 0, object.duration.high >>> 0).toNumber();
            if (object.reason != null)
                message.reason = String(object.reason);
            if (object.deviceUuid != null)
                message.deviceUuid = String(object.deviceUuid);
            if (object.endTime != null)
                message.endTime = String(object.endTime);
            return message;
        };

        /**
         * Creates a plain object from a PrivilegeTip message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {pbcommon.PrivilegeTip} message PrivilegeTip
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PrivilegeTip.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.title = "";
                object.beginTime = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.duration = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.duration = options.longs === String ? "0" : 0;
                object.reason = "";
                object.deviceUuid = "";
                object.endTime = "";
            }
            if (message.title != null && message.hasOwnProperty("title"))
                object.title = message.title;
            if (message.beginTime != null && message.hasOwnProperty("beginTime"))
                object.beginTime = message.beginTime;
            if (message.duration != null && message.hasOwnProperty("duration"))
                if (typeof message.duration === "number")
                    object.duration = options.longs === String ? String(message.duration) : message.duration;
                else
                    object.duration = options.longs === String ? $util.Long.prototype.toString.call(message.duration) : options.longs === Number ? new $util.LongBits(message.duration.low >>> 0, message.duration.high >>> 0).toNumber() : message.duration;
            if (message.reason != null && message.hasOwnProperty("reason"))
                object.reason = message.reason;
            if (message.deviceUuid != null && message.hasOwnProperty("deviceUuid"))
                object.deviceUuid = message.deviceUuid;
            if (message.endTime != null && message.hasOwnProperty("endTime"))
                object.endTime = message.endTime;
            return object;
        };

        /**
         * Converts this PrivilegeTip to JSON.
         * @function toJSON
         * @memberof pbcommon.PrivilegeTip
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PrivilegeTip.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PrivilegeTip
         * @function getTypeUrl
         * @memberof pbcommon.PrivilegeTip
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PrivilegeTip.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbcommon.PrivilegeTip";
        };

        return PrivilegeTip;
    })();

    return pbcommon;
})();

$root.pbCsms = (function() {

    /**
     * Namespace pbCsms.
     * @exports pbCsms
     * @namespace
     */
    var pbCsms = {};

    pbCsms.Customer = (function() {

        /**
         * Properties of a Customer.
         * @memberof pbCsms
         * @interface ICustomer
         * @property {number|Long|null} [id] Customer id
         * @property {string|null} [createdAt] Customer createdAt
         * @property {string|null} [updatedAt] Customer updatedAt
         * @property {string|null} [name] Customer name
         * @property {string|null} [phone] Customer phone
         * @property {string|null} [wechatOpenId] Customer wechatOpenId
         * @property {string|null} [wechatNickname] Customer wechatNickname
         * @property {string|null} [address] Customer address
         * @property {number|null} [source] Customer source
         * @property {number|null} [tag] Customer tag
         * @property {string|null} [remark] Customer remark
         * @property {number|Long|null} [userId] Customer userId
         * @property {number|Long|null} [totalRepairOrders] Customer totalRepairOrders
         */

        /**
         * Constructs a new Customer.
         * @memberof pbCsms
         * @classdesc Represents a Customer.
         * @implements ICustomer
         * @constructor
         * @param {pbCsms.ICustomer=} [properties] Properties to set
         */
        function Customer(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Customer id.
         * @member {number|Long} id
         * @memberof pbCsms.Customer
         * @instance
         */
        Customer.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Customer createdAt.
         * @member {string} createdAt
         * @memberof pbCsms.Customer
         * @instance
         */
        Customer.prototype.createdAt = "";

        /**
         * Customer updatedAt.
         * @member {string} updatedAt
         * @memberof pbCsms.Customer
         * @instance
         */
        Customer.prototype.updatedAt = "";

        /**
         * Customer name.
         * @member {string} name
         * @memberof pbCsms.Customer
         * @instance
         */
        Customer.prototype.name = "";

        /**
         * Customer phone.
         * @member {string} phone
         * @memberof pbCsms.Customer
         * @instance
         */
        Customer.prototype.phone = "";

        /**
         * Customer wechatOpenId.
         * @member {string} wechatOpenId
         * @memberof pbCsms.Customer
         * @instance
         */
        Customer.prototype.wechatOpenId = "";

        /**
         * Customer wechatNickname.
         * @member {string} wechatNickname
         * @memberof pbCsms.Customer
         * @instance
         */
        Customer.prototype.wechatNickname = "";

        /**
         * Customer address.
         * @member {string} address
         * @memberof pbCsms.Customer
         * @instance
         */
        Customer.prototype.address = "";

        /**
         * Customer source.
         * @member {number} source
         * @memberof pbCsms.Customer
         * @instance
         */
        Customer.prototype.source = 0;

        /**
         * Customer tag.
         * @member {number} tag
         * @memberof pbCsms.Customer
         * @instance
         */
        Customer.prototype.tag = 0;

        /**
         * Customer remark.
         * @member {string} remark
         * @memberof pbCsms.Customer
         * @instance
         */
        Customer.prototype.remark = "";

        /**
         * Customer userId.
         * @member {number|Long} userId
         * @memberof pbCsms.Customer
         * @instance
         */
        Customer.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Customer totalRepairOrders.
         * @member {number|Long} totalRepairOrders
         * @memberof pbCsms.Customer
         * @instance
         */
        Customer.prototype.totalRepairOrders = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new Customer instance using the specified properties.
         * @function create
         * @memberof pbCsms.Customer
         * @static
         * @param {pbCsms.ICustomer=} [properties] Properties to set
         * @returns {pbCsms.Customer} Customer instance
         */
        Customer.create = function create(properties) {
            return new Customer(properties);
        };

        /**
         * Encodes the specified Customer message. Does not implicitly {@link pbCsms.Customer.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.Customer
         * @static
         * @param {pbCsms.ICustomer} message Customer message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Customer.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.createdAt != null && Object.hasOwnProperty.call(message, "createdAt"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.createdAt);
            if (message.updatedAt != null && Object.hasOwnProperty.call(message, "updatedAt"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.updatedAt);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 10, wireType 2 =*/82).string(message.name);
            if (message.phone != null && Object.hasOwnProperty.call(message, "phone"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.phone);
            if (message.wechatOpenId != null && Object.hasOwnProperty.call(message, "wechatOpenId"))
                writer.uint32(/* id 12, wireType 2 =*/98).string(message.wechatOpenId);
            if (message.wechatNickname != null && Object.hasOwnProperty.call(message, "wechatNickname"))
                writer.uint32(/* id 13, wireType 2 =*/106).string(message.wechatNickname);
            if (message.address != null && Object.hasOwnProperty.call(message, "address"))
                writer.uint32(/* id 14, wireType 2 =*/114).string(message.address);
            if (message.source != null && Object.hasOwnProperty.call(message, "source"))
                writer.uint32(/* id 15, wireType 0 =*/120).int32(message.source);
            if (message.tag != null && Object.hasOwnProperty.call(message, "tag"))
                writer.uint32(/* id 16, wireType 0 =*/128).int32(message.tag);
            if (message.remark != null && Object.hasOwnProperty.call(message, "remark"))
                writer.uint32(/* id 17, wireType 2 =*/138).string(message.remark);
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
                writer.uint32(/* id 18, wireType 0 =*/144).int64(message.userId);
            if (message.totalRepairOrders != null && Object.hasOwnProperty.call(message, "totalRepairOrders"))
                writer.uint32(/* id 19, wireType 0 =*/152).int64(message.totalRepairOrders);
            return writer;
        };

        /**
         * Encodes the specified Customer message, length delimited. Does not implicitly {@link pbCsms.Customer.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.Customer
         * @static
         * @param {pbCsms.ICustomer} message Customer message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Customer.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Customer message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.Customer
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.Customer} Customer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Customer.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.Customer();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.createdAt = reader.string();
                        break;
                    }
                case 3: {
                        message.updatedAt = reader.string();
                        break;
                    }
                case 10: {
                        message.name = reader.string();
                        break;
                    }
                case 11: {
                        message.phone = reader.string();
                        break;
                    }
                case 12: {
                        message.wechatOpenId = reader.string();
                        break;
                    }
                case 13: {
                        message.wechatNickname = reader.string();
                        break;
                    }
                case 14: {
                        message.address = reader.string();
                        break;
                    }
                case 15: {
                        message.source = reader.int32();
                        break;
                    }
                case 16: {
                        message.tag = reader.int32();
                        break;
                    }
                case 17: {
                        message.remark = reader.string();
                        break;
                    }
                case 18: {
                        message.userId = reader.int64();
                        break;
                    }
                case 19: {
                        message.totalRepairOrders = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Customer message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.Customer
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.Customer} Customer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Customer.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Customer message.
         * @function verify
         * @memberof pbCsms.Customer
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Customer.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                if (!$util.isString(message.createdAt))
                    return "createdAt: string expected";
            if (message.updatedAt != null && message.hasOwnProperty("updatedAt"))
                if (!$util.isString(message.updatedAt))
                    return "updatedAt: string expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.phone != null && message.hasOwnProperty("phone"))
                if (!$util.isString(message.phone))
                    return "phone: string expected";
            if (message.wechatOpenId != null && message.hasOwnProperty("wechatOpenId"))
                if (!$util.isString(message.wechatOpenId))
                    return "wechatOpenId: string expected";
            if (message.wechatNickname != null && message.hasOwnProperty("wechatNickname"))
                if (!$util.isString(message.wechatNickname))
                    return "wechatNickname: string expected";
            if (message.address != null && message.hasOwnProperty("address"))
                if (!$util.isString(message.address))
                    return "address: string expected";
            if (message.source != null && message.hasOwnProperty("source"))
                if (!$util.isInteger(message.source))
                    return "source: integer expected";
            if (message.tag != null && message.hasOwnProperty("tag"))
                if (!$util.isInteger(message.tag))
                    return "tag: integer expected";
            if (message.remark != null && message.hasOwnProperty("remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.totalRepairOrders != null && message.hasOwnProperty("totalRepairOrders"))
                if (!$util.isInteger(message.totalRepairOrders) && !(message.totalRepairOrders && $util.isInteger(message.totalRepairOrders.low) && $util.isInteger(message.totalRepairOrders.high)))
                    return "totalRepairOrders: integer|Long expected";
            return null;
        };

        /**
         * Creates a Customer message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.Customer
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.Customer} Customer
         */
        Customer.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.Customer)
                return object;
            var message = new $root.pbCsms.Customer();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.createdAt != null)
                message.createdAt = String(object.createdAt);
            if (object.updatedAt != null)
                message.updatedAt = String(object.updatedAt);
            if (object.name != null)
                message.name = String(object.name);
            if (object.phone != null)
                message.phone = String(object.phone);
            if (object.wechatOpenId != null)
                message.wechatOpenId = String(object.wechatOpenId);
            if (object.wechatNickname != null)
                message.wechatNickname = String(object.wechatNickname);
            if (object.address != null)
                message.address = String(object.address);
            if (object.source != null)
                message.source = object.source | 0;
            if (object.tag != null)
                message.tag = object.tag | 0;
            if (object.remark != null)
                message.remark = String(object.remark);
            if (object.userId != null)
                if ($util.Long)
                    (message.userId = $util.Long.fromValue(object.userId)).unsigned = false;
                else if (typeof object.userId === "string")
                    message.userId = parseInt(object.userId, 10);
                else if (typeof object.userId === "number")
                    message.userId = object.userId;
                else if (typeof object.userId === "object")
                    message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber();
            if (object.totalRepairOrders != null)
                if ($util.Long)
                    (message.totalRepairOrders = $util.Long.fromValue(object.totalRepairOrders)).unsigned = false;
                else if (typeof object.totalRepairOrders === "string")
                    message.totalRepairOrders = parseInt(object.totalRepairOrders, 10);
                else if (typeof object.totalRepairOrders === "number")
                    message.totalRepairOrders = object.totalRepairOrders;
                else if (typeof object.totalRepairOrders === "object")
                    message.totalRepairOrders = new $util.LongBits(object.totalRepairOrders.low >>> 0, object.totalRepairOrders.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a Customer message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.Customer
         * @static
         * @param {pbCsms.Customer} message Customer
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Customer.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.createdAt = "";
                object.updatedAt = "";
                object.name = "";
                object.phone = "";
                object.wechatOpenId = "";
                object.wechatNickname = "";
                object.address = "";
                object.source = 0;
                object.tag = 0;
                object.remark = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.userId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.userId = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.totalRepairOrders = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.totalRepairOrders = options.longs === String ? "0" : 0;
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                object.createdAt = message.createdAt;
            if (message.updatedAt != null && message.hasOwnProperty("updatedAt"))
                object.updatedAt = message.updatedAt;
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.phone != null && message.hasOwnProperty("phone"))
                object.phone = message.phone;
            if (message.wechatOpenId != null && message.hasOwnProperty("wechatOpenId"))
                object.wechatOpenId = message.wechatOpenId;
            if (message.wechatNickname != null && message.hasOwnProperty("wechatNickname"))
                object.wechatNickname = message.wechatNickname;
            if (message.address != null && message.hasOwnProperty("address"))
                object.address = message.address;
            if (message.source != null && message.hasOwnProperty("source"))
                object.source = message.source;
            if (message.tag != null && message.hasOwnProperty("tag"))
                object.tag = message.tag;
            if (message.remark != null && message.hasOwnProperty("remark"))
                object.remark = message.remark;
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (typeof message.userId === "number")
                    object.userId = options.longs === String ? String(message.userId) : message.userId;
                else
                    object.userId = options.longs === String ? $util.Long.prototype.toString.call(message.userId) : options.longs === Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber() : message.userId;
            if (message.totalRepairOrders != null && message.hasOwnProperty("totalRepairOrders"))
                if (typeof message.totalRepairOrders === "number")
                    object.totalRepairOrders = options.longs === String ? String(message.totalRepairOrders) : message.totalRepairOrders;
                else
                    object.totalRepairOrders = options.longs === String ? $util.Long.prototype.toString.call(message.totalRepairOrders) : options.longs === Number ? new $util.LongBits(message.totalRepairOrders.low >>> 0, message.totalRepairOrders.high >>> 0).toNumber() : message.totalRepairOrders;
            return object;
        };

        /**
         * Converts this Customer to JSON.
         * @function toJSON
         * @memberof pbCsms.Customer
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Customer.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for Customer
         * @function getTypeUrl
         * @memberof pbCsms.Customer
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Customer.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.Customer";
        };

        return Customer;
    })();

    pbCsms.RepairOrder = (function() {

        /**
         * Properties of a RepairOrder.
         * @memberof pbCsms
         * @interface IRepairOrder
         * @property {number|Long|null} [id] RepairOrder id
         * @property {string|null} [createdAt] RepairOrder createdAt
         * @property {string|null} [updatedAt] RepairOrder updatedAt
         * @property {string|null} [orderNo] RepairOrder orderNo
         * @property {string|null} [deviceName] RepairOrder deviceName
         * @property {string|null} [deviceCode] RepairOrder deviceCode
         * @property {string|null} [location] RepairOrder location
         * @property {string|null} [reporter] RepairOrder reporter
         * @property {string|null} [reporterPhone] RepairOrder reporterPhone
         * @property {string|null} [problem] RepairOrder problem
         * @property {string|null} [images] RepairOrder images
         * @property {number|null} [urgency] RepairOrder urgency
         * @property {number|null} [status] RepairOrder status
         * @property {string|null} [technician] RepairOrder technician
         * @property {string|null} [technicianPhone] RepairOrder technicianPhone
         * @property {string|null} [acceptedAt] RepairOrder acceptedAt
         * @property {string|null} [completedAt] RepairOrder completedAt
         * @property {string|null} [remark] RepairOrder remark
         * @property {number|Long|null} [customerId] RepairOrder customerId
         * @property {string|null} [customerName] RepairOrder customerName
         * @property {string|null} [customerPhone] RepairOrder customerPhone
         * @property {number|null} [quoteAmount] RepairOrder quoteAmount
         * @property {string|null} [quotedAt] RepairOrder quotedAt
         * @property {string|null} [approvedAt] RepairOrder approvedAt
         * @property {string|null} [paidAt] RepairOrder paidAt
         * @property {number|null} [paymentMethod] RepairOrder paymentMethod
         * @property {boolean|null} [isPickedUp] RepairOrder isPickedUp
         * @property {string|null} [pickedUpAt] RepairOrder pickedUpAt
         * @property {number|null} [paidAmount] RepairOrder paidAmount
         * @property {string|null} [operator] RepairOrder operator
         */

        /**
         * Constructs a new RepairOrder.
         * @memberof pbCsms
         * @classdesc Represents a RepairOrder.
         * @implements IRepairOrder
         * @constructor
         * @param {pbCsms.IRepairOrder=} [properties] Properties to set
         */
        function RepairOrder(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RepairOrder id.
         * @member {number|Long} id
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * RepairOrder createdAt.
         * @member {string} createdAt
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.createdAt = "";

        /**
         * RepairOrder updatedAt.
         * @member {string} updatedAt
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.updatedAt = "";

        /**
         * RepairOrder orderNo.
         * @member {string} orderNo
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.orderNo = "";

        /**
         * RepairOrder deviceName.
         * @member {string} deviceName
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.deviceName = "";

        /**
         * RepairOrder deviceCode.
         * @member {string} deviceCode
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.deviceCode = "";

        /**
         * RepairOrder location.
         * @member {string} location
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.location = "";

        /**
         * RepairOrder reporter.
         * @member {string} reporter
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.reporter = "";

        /**
         * RepairOrder reporterPhone.
         * @member {string} reporterPhone
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.reporterPhone = "";

        /**
         * RepairOrder problem.
         * @member {string} problem
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.problem = "";

        /**
         * RepairOrder images.
         * @member {string} images
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.images = "";

        /**
         * RepairOrder urgency.
         * @member {number} urgency
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.urgency = 0;

        /**
         * RepairOrder status.
         * @member {number} status
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.status = 0;

        /**
         * RepairOrder technician.
         * @member {string} technician
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.technician = "";

        /**
         * RepairOrder technicianPhone.
         * @member {string} technicianPhone
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.technicianPhone = "";

        /**
         * RepairOrder acceptedAt.
         * @member {string} acceptedAt
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.acceptedAt = "";

        /**
         * RepairOrder completedAt.
         * @member {string} completedAt
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.completedAt = "";

        /**
         * RepairOrder remark.
         * @member {string} remark
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.remark = "";

        /**
         * RepairOrder customerId.
         * @member {number|Long} customerId
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.customerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * RepairOrder customerName.
         * @member {string} customerName
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.customerName = "";

        /**
         * RepairOrder customerPhone.
         * @member {string} customerPhone
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.customerPhone = "";

        /**
         * RepairOrder quoteAmount.
         * @member {number} quoteAmount
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.quoteAmount = 0;

        /**
         * RepairOrder quotedAt.
         * @member {string} quotedAt
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.quotedAt = "";

        /**
         * RepairOrder approvedAt.
         * @member {string} approvedAt
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.approvedAt = "";

        /**
         * RepairOrder paidAt.
         * @member {string} paidAt
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.paidAt = "";

        /**
         * RepairOrder paymentMethod.
         * @member {number} paymentMethod
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.paymentMethod = 0;

        /**
         * RepairOrder isPickedUp.
         * @member {boolean} isPickedUp
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.isPickedUp = false;

        /**
         * RepairOrder pickedUpAt.
         * @member {string} pickedUpAt
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.pickedUpAt = "";

        /**
         * RepairOrder paidAmount.
         * @member {number} paidAmount
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.paidAmount = 0;

        /**
         * RepairOrder operator.
         * @member {string} operator
         * @memberof pbCsms.RepairOrder
         * @instance
         */
        RepairOrder.prototype.operator = "";

        /**
         * Creates a new RepairOrder instance using the specified properties.
         * @function create
         * @memberof pbCsms.RepairOrder
         * @static
         * @param {pbCsms.IRepairOrder=} [properties] Properties to set
         * @returns {pbCsms.RepairOrder} RepairOrder instance
         */
        RepairOrder.create = function create(properties) {
            return new RepairOrder(properties);
        };

        /**
         * Encodes the specified RepairOrder message. Does not implicitly {@link pbCsms.RepairOrder.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.RepairOrder
         * @static
         * @param {pbCsms.IRepairOrder} message RepairOrder message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepairOrder.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.createdAt != null && Object.hasOwnProperty.call(message, "createdAt"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.createdAt);
            if (message.updatedAt != null && Object.hasOwnProperty.call(message, "updatedAt"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.updatedAt);
            if (message.orderNo != null && Object.hasOwnProperty.call(message, "orderNo"))
                writer.uint32(/* id 10, wireType 2 =*/82).string(message.orderNo);
            if (message.deviceName != null && Object.hasOwnProperty.call(message, "deviceName"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.deviceName);
            if (message.deviceCode != null && Object.hasOwnProperty.call(message, "deviceCode"))
                writer.uint32(/* id 12, wireType 2 =*/98).string(message.deviceCode);
            if (message.location != null && Object.hasOwnProperty.call(message, "location"))
                writer.uint32(/* id 13, wireType 2 =*/106).string(message.location);
            if (message.reporter != null && Object.hasOwnProperty.call(message, "reporter"))
                writer.uint32(/* id 14, wireType 2 =*/114).string(message.reporter);
            if (message.reporterPhone != null && Object.hasOwnProperty.call(message, "reporterPhone"))
                writer.uint32(/* id 15, wireType 2 =*/122).string(message.reporterPhone);
            if (message.problem != null && Object.hasOwnProperty.call(message, "problem"))
                writer.uint32(/* id 16, wireType 2 =*/130).string(message.problem);
            if (message.images != null && Object.hasOwnProperty.call(message, "images"))
                writer.uint32(/* id 17, wireType 2 =*/138).string(message.images);
            if (message.urgency != null && Object.hasOwnProperty.call(message, "urgency"))
                writer.uint32(/* id 18, wireType 0 =*/144).int32(message.urgency);
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 19, wireType 0 =*/152).int32(message.status);
            if (message.technician != null && Object.hasOwnProperty.call(message, "technician"))
                writer.uint32(/* id 20, wireType 2 =*/162).string(message.technician);
            if (message.technicianPhone != null && Object.hasOwnProperty.call(message, "technicianPhone"))
                writer.uint32(/* id 21, wireType 2 =*/170).string(message.technicianPhone);
            if (message.acceptedAt != null && Object.hasOwnProperty.call(message, "acceptedAt"))
                writer.uint32(/* id 22, wireType 2 =*/178).string(message.acceptedAt);
            if (message.completedAt != null && Object.hasOwnProperty.call(message, "completedAt"))
                writer.uint32(/* id 23, wireType 2 =*/186).string(message.completedAt);
            if (message.remark != null && Object.hasOwnProperty.call(message, "remark"))
                writer.uint32(/* id 24, wireType 2 =*/194).string(message.remark);
            if (message.customerId != null && Object.hasOwnProperty.call(message, "customerId"))
                writer.uint32(/* id 25, wireType 0 =*/200).int64(message.customerId);
            if (message.customerName != null && Object.hasOwnProperty.call(message, "customerName"))
                writer.uint32(/* id 26, wireType 2 =*/210).string(message.customerName);
            if (message.customerPhone != null && Object.hasOwnProperty.call(message, "customerPhone"))
                writer.uint32(/* id 27, wireType 2 =*/218).string(message.customerPhone);
            if (message.quoteAmount != null && Object.hasOwnProperty.call(message, "quoteAmount"))
                writer.uint32(/* id 28, wireType 1 =*/225).double(message.quoteAmount);
            if (message.quotedAt != null && Object.hasOwnProperty.call(message, "quotedAt"))
                writer.uint32(/* id 29, wireType 2 =*/234).string(message.quotedAt);
            if (message.approvedAt != null && Object.hasOwnProperty.call(message, "approvedAt"))
                writer.uint32(/* id 30, wireType 2 =*/242).string(message.approvedAt);
            if (message.paidAt != null && Object.hasOwnProperty.call(message, "paidAt"))
                writer.uint32(/* id 31, wireType 2 =*/250).string(message.paidAt);
            if (message.paymentMethod != null && Object.hasOwnProperty.call(message, "paymentMethod"))
                writer.uint32(/* id 32, wireType 0 =*/256).int32(message.paymentMethod);
            if (message.isPickedUp != null && Object.hasOwnProperty.call(message, "isPickedUp"))
                writer.uint32(/* id 33, wireType 0 =*/264).bool(message.isPickedUp);
            if (message.pickedUpAt != null && Object.hasOwnProperty.call(message, "pickedUpAt"))
                writer.uint32(/* id 34, wireType 2 =*/274).string(message.pickedUpAt);
            if (message.paidAmount != null && Object.hasOwnProperty.call(message, "paidAmount"))
                writer.uint32(/* id 35, wireType 1 =*/281).double(message.paidAmount);
            if (message.operator != null && Object.hasOwnProperty.call(message, "operator"))
                writer.uint32(/* id 36, wireType 2 =*/290).string(message.operator);
            return writer;
        };

        /**
         * Encodes the specified RepairOrder message, length delimited. Does not implicitly {@link pbCsms.RepairOrder.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.RepairOrder
         * @static
         * @param {pbCsms.IRepairOrder} message RepairOrder message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepairOrder.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RepairOrder message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.RepairOrder
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.RepairOrder} RepairOrder
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepairOrder.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.RepairOrder();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.createdAt = reader.string();
                        break;
                    }
                case 3: {
                        message.updatedAt = reader.string();
                        break;
                    }
                case 10: {
                        message.orderNo = reader.string();
                        break;
                    }
                case 11: {
                        message.deviceName = reader.string();
                        break;
                    }
                case 12: {
                        message.deviceCode = reader.string();
                        break;
                    }
                case 13: {
                        message.location = reader.string();
                        break;
                    }
                case 14: {
                        message.reporter = reader.string();
                        break;
                    }
                case 15: {
                        message.reporterPhone = reader.string();
                        break;
                    }
                case 16: {
                        message.problem = reader.string();
                        break;
                    }
                case 17: {
                        message.images = reader.string();
                        break;
                    }
                case 18: {
                        message.urgency = reader.int32();
                        break;
                    }
                case 19: {
                        message.status = reader.int32();
                        break;
                    }
                case 20: {
                        message.technician = reader.string();
                        break;
                    }
                case 21: {
                        message.technicianPhone = reader.string();
                        break;
                    }
                case 22: {
                        message.acceptedAt = reader.string();
                        break;
                    }
                case 23: {
                        message.completedAt = reader.string();
                        break;
                    }
                case 24: {
                        message.remark = reader.string();
                        break;
                    }
                case 25: {
                        message.customerId = reader.int64();
                        break;
                    }
                case 26: {
                        message.customerName = reader.string();
                        break;
                    }
                case 27: {
                        message.customerPhone = reader.string();
                        break;
                    }
                case 28: {
                        message.quoteAmount = reader.double();
                        break;
                    }
                case 29: {
                        message.quotedAt = reader.string();
                        break;
                    }
                case 30: {
                        message.approvedAt = reader.string();
                        break;
                    }
                case 31: {
                        message.paidAt = reader.string();
                        break;
                    }
                case 32: {
                        message.paymentMethod = reader.int32();
                        break;
                    }
                case 33: {
                        message.isPickedUp = reader.bool();
                        break;
                    }
                case 34: {
                        message.pickedUpAt = reader.string();
                        break;
                    }
                case 35: {
                        message.paidAmount = reader.double();
                        break;
                    }
                case 36: {
                        message.operator = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RepairOrder message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.RepairOrder
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.RepairOrder} RepairOrder
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepairOrder.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RepairOrder message.
         * @function verify
         * @memberof pbCsms.RepairOrder
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RepairOrder.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                if (!$util.isString(message.createdAt))
                    return "createdAt: string expected";
            if (message.updatedAt != null && message.hasOwnProperty("updatedAt"))
                if (!$util.isString(message.updatedAt))
                    return "updatedAt: string expected";
            if (message.orderNo != null && message.hasOwnProperty("orderNo"))
                if (!$util.isString(message.orderNo))
                    return "orderNo: string expected";
            if (message.deviceName != null && message.hasOwnProperty("deviceName"))
                if (!$util.isString(message.deviceName))
                    return "deviceName: string expected";
            if (message.deviceCode != null && message.hasOwnProperty("deviceCode"))
                if (!$util.isString(message.deviceCode))
                    return "deviceCode: string expected";
            if (message.location != null && message.hasOwnProperty("location"))
                if (!$util.isString(message.location))
                    return "location: string expected";
            if (message.reporter != null && message.hasOwnProperty("reporter"))
                if (!$util.isString(message.reporter))
                    return "reporter: string expected";
            if (message.reporterPhone != null && message.hasOwnProperty("reporterPhone"))
                if (!$util.isString(message.reporterPhone))
                    return "reporterPhone: string expected";
            if (message.problem != null && message.hasOwnProperty("problem"))
                if (!$util.isString(message.problem))
                    return "problem: string expected";
            if (message.images != null && message.hasOwnProperty("images"))
                if (!$util.isString(message.images))
                    return "images: string expected";
            if (message.urgency != null && message.hasOwnProperty("urgency"))
                if (!$util.isInteger(message.urgency))
                    return "urgency: integer expected";
            if (message.status != null && message.hasOwnProperty("status"))
                if (!$util.isInteger(message.status))
                    return "status: integer expected";
            if (message.technician != null && message.hasOwnProperty("technician"))
                if (!$util.isString(message.technician))
                    return "technician: string expected";
            if (message.technicianPhone != null && message.hasOwnProperty("technicianPhone"))
                if (!$util.isString(message.technicianPhone))
                    return "technicianPhone: string expected";
            if (message.acceptedAt != null && message.hasOwnProperty("acceptedAt"))
                if (!$util.isString(message.acceptedAt))
                    return "acceptedAt: string expected";
            if (message.completedAt != null && message.hasOwnProperty("completedAt"))
                if (!$util.isString(message.completedAt))
                    return "completedAt: string expected";
            if (message.remark != null && message.hasOwnProperty("remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            if (message.customerId != null && message.hasOwnProperty("customerId"))
                if (!$util.isInteger(message.customerId) && !(message.customerId && $util.isInteger(message.customerId.low) && $util.isInteger(message.customerId.high)))
                    return "customerId: integer|Long expected";
            if (message.customerName != null && message.hasOwnProperty("customerName"))
                if (!$util.isString(message.customerName))
                    return "customerName: string expected";
            if (message.customerPhone != null && message.hasOwnProperty("customerPhone"))
                if (!$util.isString(message.customerPhone))
                    return "customerPhone: string expected";
            if (message.quoteAmount != null && message.hasOwnProperty("quoteAmount"))
                if (typeof message.quoteAmount !== "number")
                    return "quoteAmount: number expected";
            if (message.quotedAt != null && message.hasOwnProperty("quotedAt"))
                if (!$util.isString(message.quotedAt))
                    return "quotedAt: string expected";
            if (message.approvedAt != null && message.hasOwnProperty("approvedAt"))
                if (!$util.isString(message.approvedAt))
                    return "approvedAt: string expected";
            if (message.paidAt != null && message.hasOwnProperty("paidAt"))
                if (!$util.isString(message.paidAt))
                    return "paidAt: string expected";
            if (message.paymentMethod != null && message.hasOwnProperty("paymentMethod"))
                if (!$util.isInteger(message.paymentMethod))
                    return "paymentMethod: integer expected";
            if (message.isPickedUp != null && message.hasOwnProperty("isPickedUp"))
                if (typeof message.isPickedUp !== "boolean")
                    return "isPickedUp: boolean expected";
            if (message.pickedUpAt != null && message.hasOwnProperty("pickedUpAt"))
                if (!$util.isString(message.pickedUpAt))
                    return "pickedUpAt: string expected";
            if (message.paidAmount != null && message.hasOwnProperty("paidAmount"))
                if (typeof message.paidAmount !== "number")
                    return "paidAmount: number expected";
            if (message.operator != null && message.hasOwnProperty("operator"))
                if (!$util.isString(message.operator))
                    return "operator: string expected";
            return null;
        };

        /**
         * Creates a RepairOrder message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.RepairOrder
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.RepairOrder} RepairOrder
         */
        RepairOrder.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.RepairOrder)
                return object;
            var message = new $root.pbCsms.RepairOrder();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.createdAt != null)
                message.createdAt = String(object.createdAt);
            if (object.updatedAt != null)
                message.updatedAt = String(object.updatedAt);
            if (object.orderNo != null)
                message.orderNo = String(object.orderNo);
            if (object.deviceName != null)
                message.deviceName = String(object.deviceName);
            if (object.deviceCode != null)
                message.deviceCode = String(object.deviceCode);
            if (object.location != null)
                message.location = String(object.location);
            if (object.reporter != null)
                message.reporter = String(object.reporter);
            if (object.reporterPhone != null)
                message.reporterPhone = String(object.reporterPhone);
            if (object.problem != null)
                message.problem = String(object.problem);
            if (object.images != null)
                message.images = String(object.images);
            if (object.urgency != null)
                message.urgency = object.urgency | 0;
            if (object.status != null)
                message.status = object.status | 0;
            if (object.technician != null)
                message.technician = String(object.technician);
            if (object.technicianPhone != null)
                message.technicianPhone = String(object.technicianPhone);
            if (object.acceptedAt != null)
                message.acceptedAt = String(object.acceptedAt);
            if (object.completedAt != null)
                message.completedAt = String(object.completedAt);
            if (object.remark != null)
                message.remark = String(object.remark);
            if (object.customerId != null)
                if ($util.Long)
                    (message.customerId = $util.Long.fromValue(object.customerId)).unsigned = false;
                else if (typeof object.customerId === "string")
                    message.customerId = parseInt(object.customerId, 10);
                else if (typeof object.customerId === "number")
                    message.customerId = object.customerId;
                else if (typeof object.customerId === "object")
                    message.customerId = new $util.LongBits(object.customerId.low >>> 0, object.customerId.high >>> 0).toNumber();
            if (object.customerName != null)
                message.customerName = String(object.customerName);
            if (object.customerPhone != null)
                message.customerPhone = String(object.customerPhone);
            if (object.quoteAmount != null)
                message.quoteAmount = Number(object.quoteAmount);
            if (object.quotedAt != null)
                message.quotedAt = String(object.quotedAt);
            if (object.approvedAt != null)
                message.approvedAt = String(object.approvedAt);
            if (object.paidAt != null)
                message.paidAt = String(object.paidAt);
            if (object.paymentMethod != null)
                message.paymentMethod = object.paymentMethod | 0;
            if (object.isPickedUp != null)
                message.isPickedUp = Boolean(object.isPickedUp);
            if (object.pickedUpAt != null)
                message.pickedUpAt = String(object.pickedUpAt);
            if (object.paidAmount != null)
                message.paidAmount = Number(object.paidAmount);
            if (object.operator != null)
                message.operator = String(object.operator);
            return message;
        };

        /**
         * Creates a plain object from a RepairOrder message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.RepairOrder
         * @static
         * @param {pbCsms.RepairOrder} message RepairOrder
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RepairOrder.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.createdAt = "";
                object.updatedAt = "";
                object.orderNo = "";
                object.deviceName = "";
                object.deviceCode = "";
                object.location = "";
                object.reporter = "";
                object.reporterPhone = "";
                object.problem = "";
                object.images = "";
                object.urgency = 0;
                object.status = 0;
                object.technician = "";
                object.technicianPhone = "";
                object.acceptedAt = "";
                object.completedAt = "";
                object.remark = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.customerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.customerId = options.longs === String ? "0" : 0;
                object.customerName = "";
                object.customerPhone = "";
                object.quoteAmount = 0;
                object.quotedAt = "";
                object.approvedAt = "";
                object.paidAt = "";
                object.paymentMethod = 0;
                object.isPickedUp = false;
                object.pickedUpAt = "";
                object.paidAmount = 0;
                object.operator = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                object.createdAt = message.createdAt;
            if (message.updatedAt != null && message.hasOwnProperty("updatedAt"))
                object.updatedAt = message.updatedAt;
            if (message.orderNo != null && message.hasOwnProperty("orderNo"))
                object.orderNo = message.orderNo;
            if (message.deviceName != null && message.hasOwnProperty("deviceName"))
                object.deviceName = message.deviceName;
            if (message.deviceCode != null && message.hasOwnProperty("deviceCode"))
                object.deviceCode = message.deviceCode;
            if (message.location != null && message.hasOwnProperty("location"))
                object.location = message.location;
            if (message.reporter != null && message.hasOwnProperty("reporter"))
                object.reporter = message.reporter;
            if (message.reporterPhone != null && message.hasOwnProperty("reporterPhone"))
                object.reporterPhone = message.reporterPhone;
            if (message.problem != null && message.hasOwnProperty("problem"))
                object.problem = message.problem;
            if (message.images != null && message.hasOwnProperty("images"))
                object.images = message.images;
            if (message.urgency != null && message.hasOwnProperty("urgency"))
                object.urgency = message.urgency;
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = message.status;
            if (message.technician != null && message.hasOwnProperty("technician"))
                object.technician = message.technician;
            if (message.technicianPhone != null && message.hasOwnProperty("technicianPhone"))
                object.technicianPhone = message.technicianPhone;
            if (message.acceptedAt != null && message.hasOwnProperty("acceptedAt"))
                object.acceptedAt = message.acceptedAt;
            if (message.completedAt != null && message.hasOwnProperty("completedAt"))
                object.completedAt = message.completedAt;
            if (message.remark != null && message.hasOwnProperty("remark"))
                object.remark = message.remark;
            if (message.customerId != null && message.hasOwnProperty("customerId"))
                if (typeof message.customerId === "number")
                    object.customerId = options.longs === String ? String(message.customerId) : message.customerId;
                else
                    object.customerId = options.longs === String ? $util.Long.prototype.toString.call(message.customerId) : options.longs === Number ? new $util.LongBits(message.customerId.low >>> 0, message.customerId.high >>> 0).toNumber() : message.customerId;
            if (message.customerName != null && message.hasOwnProperty("customerName"))
                object.customerName = message.customerName;
            if (message.customerPhone != null && message.hasOwnProperty("customerPhone"))
                object.customerPhone = message.customerPhone;
            if (message.quoteAmount != null && message.hasOwnProperty("quoteAmount"))
                object.quoteAmount = options.json && !isFinite(message.quoteAmount) ? String(message.quoteAmount) : message.quoteAmount;
            if (message.quotedAt != null && message.hasOwnProperty("quotedAt"))
                object.quotedAt = message.quotedAt;
            if (message.approvedAt != null && message.hasOwnProperty("approvedAt"))
                object.approvedAt = message.approvedAt;
            if (message.paidAt != null && message.hasOwnProperty("paidAt"))
                object.paidAt = message.paidAt;
            if (message.paymentMethod != null && message.hasOwnProperty("paymentMethod"))
                object.paymentMethod = message.paymentMethod;
            if (message.isPickedUp != null && message.hasOwnProperty("isPickedUp"))
                object.isPickedUp = message.isPickedUp;
            if (message.pickedUpAt != null && message.hasOwnProperty("pickedUpAt"))
                object.pickedUpAt = message.pickedUpAt;
            if (message.paidAmount != null && message.hasOwnProperty("paidAmount"))
                object.paidAmount = options.json && !isFinite(message.paidAmount) ? String(message.paidAmount) : message.paidAmount;
            if (message.operator != null && message.hasOwnProperty("operator"))
                object.operator = message.operator;
            return object;
        };

        /**
         * Converts this RepairOrder to JSON.
         * @function toJSON
         * @memberof pbCsms.RepairOrder
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RepairOrder.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for RepairOrder
         * @function getTypeUrl
         * @memberof pbCsms.RepairOrder
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RepairOrder.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.RepairOrder";
        };

        return RepairOrder;
    })();

    pbCsms.RepairOrderItem = (function() {

        /**
         * Properties of a RepairOrderItem.
         * @memberof pbCsms
         * @interface IRepairOrderItem
         * @property {number|Long|null} [id] RepairOrderItem id
         * @property {string|null} [createdAt] RepairOrderItem createdAt
         * @property {number|Long|null} [repairOrderId] RepairOrderItem repairOrderId
         * @property {number|null} [itemType] RepairOrderItem itemType
         * @property {string|null} [skuId] RepairOrderItem skuId
         * @property {string|null} [skuCode] RepairOrderItem skuCode
         * @property {string|null} [productName] RepairOrderItem productName
         * @property {string|null} [spec] RepairOrderItem spec
         * @property {string|null} [unit] RepairOrderItem unit
         * @property {number|null} [unitPrice] RepairOrderItem unitPrice
         * @property {number|null} [quantity] RepairOrderItem quantity
         * @property {number|null} [amount] RepairOrderItem amount
         * @property {string|null} [remark] RepairOrderItem remark
         */

        /**
         * Constructs a new RepairOrderItem.
         * @memberof pbCsms
         * @classdesc Represents a RepairOrderItem.
         * @implements IRepairOrderItem
         * @constructor
         * @param {pbCsms.IRepairOrderItem=} [properties] Properties to set
         */
        function RepairOrderItem(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RepairOrderItem id.
         * @member {number|Long} id
         * @memberof pbCsms.RepairOrderItem
         * @instance
         */
        RepairOrderItem.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * RepairOrderItem createdAt.
         * @member {string} createdAt
         * @memberof pbCsms.RepairOrderItem
         * @instance
         */
        RepairOrderItem.prototype.createdAt = "";

        /**
         * RepairOrderItem repairOrderId.
         * @member {number|Long} repairOrderId
         * @memberof pbCsms.RepairOrderItem
         * @instance
         */
        RepairOrderItem.prototype.repairOrderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * RepairOrderItem itemType.
         * @member {number} itemType
         * @memberof pbCsms.RepairOrderItem
         * @instance
         */
        RepairOrderItem.prototype.itemType = 0;

        /**
         * RepairOrderItem skuId.
         * @member {string} skuId
         * @memberof pbCsms.RepairOrderItem
         * @instance
         */
        RepairOrderItem.prototype.skuId = "";

        /**
         * RepairOrderItem skuCode.
         * @member {string} skuCode
         * @memberof pbCsms.RepairOrderItem
         * @instance
         */
        RepairOrderItem.prototype.skuCode = "";

        /**
         * RepairOrderItem productName.
         * @member {string} productName
         * @memberof pbCsms.RepairOrderItem
         * @instance
         */
        RepairOrderItem.prototype.productName = "";

        /**
         * RepairOrderItem spec.
         * @member {string} spec
         * @memberof pbCsms.RepairOrderItem
         * @instance
         */
        RepairOrderItem.prototype.spec = "";

        /**
         * RepairOrderItem unit.
         * @member {string} unit
         * @memberof pbCsms.RepairOrderItem
         * @instance
         */
        RepairOrderItem.prototype.unit = "";

        /**
         * RepairOrderItem unitPrice.
         * @member {number} unitPrice
         * @memberof pbCsms.RepairOrderItem
         * @instance
         */
        RepairOrderItem.prototype.unitPrice = 0;

        /**
         * RepairOrderItem quantity.
         * @member {number} quantity
         * @memberof pbCsms.RepairOrderItem
         * @instance
         */
        RepairOrderItem.prototype.quantity = 0;

        /**
         * RepairOrderItem amount.
         * @member {number} amount
         * @memberof pbCsms.RepairOrderItem
         * @instance
         */
        RepairOrderItem.prototype.amount = 0;

        /**
         * RepairOrderItem remark.
         * @member {string} remark
         * @memberof pbCsms.RepairOrderItem
         * @instance
         */
        RepairOrderItem.prototype.remark = "";

        /**
         * Creates a new RepairOrderItem instance using the specified properties.
         * @function create
         * @memberof pbCsms.RepairOrderItem
         * @static
         * @param {pbCsms.IRepairOrderItem=} [properties] Properties to set
         * @returns {pbCsms.RepairOrderItem} RepairOrderItem instance
         */
        RepairOrderItem.create = function create(properties) {
            return new RepairOrderItem(properties);
        };

        /**
         * Encodes the specified RepairOrderItem message. Does not implicitly {@link pbCsms.RepairOrderItem.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.RepairOrderItem
         * @static
         * @param {pbCsms.IRepairOrderItem} message RepairOrderItem message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepairOrderItem.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.createdAt != null && Object.hasOwnProperty.call(message, "createdAt"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.createdAt);
            if (message.repairOrderId != null && Object.hasOwnProperty.call(message, "repairOrderId"))
                writer.uint32(/* id 10, wireType 0 =*/80).int64(message.repairOrderId);
            if (message.itemType != null && Object.hasOwnProperty.call(message, "itemType"))
                writer.uint32(/* id 11, wireType 0 =*/88).int32(message.itemType);
            if (message.skuId != null && Object.hasOwnProperty.call(message, "skuId"))
                writer.uint32(/* id 12, wireType 2 =*/98).string(message.skuId);
            if (message.skuCode != null && Object.hasOwnProperty.call(message, "skuCode"))
                writer.uint32(/* id 13, wireType 2 =*/106).string(message.skuCode);
            if (message.productName != null && Object.hasOwnProperty.call(message, "productName"))
                writer.uint32(/* id 14, wireType 2 =*/114).string(message.productName);
            if (message.spec != null && Object.hasOwnProperty.call(message, "spec"))
                writer.uint32(/* id 15, wireType 2 =*/122).string(message.spec);
            if (message.unit != null && Object.hasOwnProperty.call(message, "unit"))
                writer.uint32(/* id 16, wireType 2 =*/130).string(message.unit);
            if (message.unitPrice != null && Object.hasOwnProperty.call(message, "unitPrice"))
                writer.uint32(/* id 17, wireType 1 =*/137).double(message.unitPrice);
            if (message.quantity != null && Object.hasOwnProperty.call(message, "quantity"))
                writer.uint32(/* id 18, wireType 0 =*/144).int32(message.quantity);
            if (message.amount != null && Object.hasOwnProperty.call(message, "amount"))
                writer.uint32(/* id 19, wireType 1 =*/153).double(message.amount);
            if (message.remark != null && Object.hasOwnProperty.call(message, "remark"))
                writer.uint32(/* id 20, wireType 2 =*/162).string(message.remark);
            return writer;
        };

        /**
         * Encodes the specified RepairOrderItem message, length delimited. Does not implicitly {@link pbCsms.RepairOrderItem.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.RepairOrderItem
         * @static
         * @param {pbCsms.IRepairOrderItem} message RepairOrderItem message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepairOrderItem.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RepairOrderItem message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.RepairOrderItem
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.RepairOrderItem} RepairOrderItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepairOrderItem.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.RepairOrderItem();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.createdAt = reader.string();
                        break;
                    }
                case 10: {
                        message.repairOrderId = reader.int64();
                        break;
                    }
                case 11: {
                        message.itemType = reader.int32();
                        break;
                    }
                case 12: {
                        message.skuId = reader.string();
                        break;
                    }
                case 13: {
                        message.skuCode = reader.string();
                        break;
                    }
                case 14: {
                        message.productName = reader.string();
                        break;
                    }
                case 15: {
                        message.spec = reader.string();
                        break;
                    }
                case 16: {
                        message.unit = reader.string();
                        break;
                    }
                case 17: {
                        message.unitPrice = reader.double();
                        break;
                    }
                case 18: {
                        message.quantity = reader.int32();
                        break;
                    }
                case 19: {
                        message.amount = reader.double();
                        break;
                    }
                case 20: {
                        message.remark = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RepairOrderItem message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.RepairOrderItem
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.RepairOrderItem} RepairOrderItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepairOrderItem.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RepairOrderItem message.
         * @function verify
         * @memberof pbCsms.RepairOrderItem
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RepairOrderItem.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                if (!$util.isString(message.createdAt))
                    return "createdAt: string expected";
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (!$util.isInteger(message.repairOrderId) && !(message.repairOrderId && $util.isInteger(message.repairOrderId.low) && $util.isInteger(message.repairOrderId.high)))
                    return "repairOrderId: integer|Long expected";
            if (message.itemType != null && message.hasOwnProperty("itemType"))
                if (!$util.isInteger(message.itemType))
                    return "itemType: integer expected";
            if (message.skuId != null && message.hasOwnProperty("skuId"))
                if (!$util.isString(message.skuId))
                    return "skuId: string expected";
            if (message.skuCode != null && message.hasOwnProperty("skuCode"))
                if (!$util.isString(message.skuCode))
                    return "skuCode: string expected";
            if (message.productName != null && message.hasOwnProperty("productName"))
                if (!$util.isString(message.productName))
                    return "productName: string expected";
            if (message.spec != null && message.hasOwnProperty("spec"))
                if (!$util.isString(message.spec))
                    return "spec: string expected";
            if (message.unit != null && message.hasOwnProperty("unit"))
                if (!$util.isString(message.unit))
                    return "unit: string expected";
            if (message.unitPrice != null && message.hasOwnProperty("unitPrice"))
                if (typeof message.unitPrice !== "number")
                    return "unitPrice: number expected";
            if (message.quantity != null && message.hasOwnProperty("quantity"))
                if (!$util.isInteger(message.quantity))
                    return "quantity: integer expected";
            if (message.amount != null && message.hasOwnProperty("amount"))
                if (typeof message.amount !== "number")
                    return "amount: number expected";
            if (message.remark != null && message.hasOwnProperty("remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            return null;
        };

        /**
         * Creates a RepairOrderItem message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.RepairOrderItem
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.RepairOrderItem} RepairOrderItem
         */
        RepairOrderItem.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.RepairOrderItem)
                return object;
            var message = new $root.pbCsms.RepairOrderItem();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.createdAt != null)
                message.createdAt = String(object.createdAt);
            if (object.repairOrderId != null)
                if ($util.Long)
                    (message.repairOrderId = $util.Long.fromValue(object.repairOrderId)).unsigned = false;
                else if (typeof object.repairOrderId === "string")
                    message.repairOrderId = parseInt(object.repairOrderId, 10);
                else if (typeof object.repairOrderId === "number")
                    message.repairOrderId = object.repairOrderId;
                else if (typeof object.repairOrderId === "object")
                    message.repairOrderId = new $util.LongBits(object.repairOrderId.low >>> 0, object.repairOrderId.high >>> 0).toNumber();
            if (object.itemType != null)
                message.itemType = object.itemType | 0;
            if (object.skuId != null)
                message.skuId = String(object.skuId);
            if (object.skuCode != null)
                message.skuCode = String(object.skuCode);
            if (object.productName != null)
                message.productName = String(object.productName);
            if (object.spec != null)
                message.spec = String(object.spec);
            if (object.unit != null)
                message.unit = String(object.unit);
            if (object.unitPrice != null)
                message.unitPrice = Number(object.unitPrice);
            if (object.quantity != null)
                message.quantity = object.quantity | 0;
            if (object.amount != null)
                message.amount = Number(object.amount);
            if (object.remark != null)
                message.remark = String(object.remark);
            return message;
        };

        /**
         * Creates a plain object from a RepairOrderItem message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.RepairOrderItem
         * @static
         * @param {pbCsms.RepairOrderItem} message RepairOrderItem
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RepairOrderItem.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.createdAt = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.repairOrderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.repairOrderId = options.longs === String ? "0" : 0;
                object.itemType = 0;
                object.skuId = "";
                object.skuCode = "";
                object.productName = "";
                object.spec = "";
                object.unit = "";
                object.unitPrice = 0;
                object.quantity = 0;
                object.amount = 0;
                object.remark = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                object.createdAt = message.createdAt;
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (typeof message.repairOrderId === "number")
                    object.repairOrderId = options.longs === String ? String(message.repairOrderId) : message.repairOrderId;
                else
                    object.repairOrderId = options.longs === String ? $util.Long.prototype.toString.call(message.repairOrderId) : options.longs === Number ? new $util.LongBits(message.repairOrderId.low >>> 0, message.repairOrderId.high >>> 0).toNumber() : message.repairOrderId;
            if (message.itemType != null && message.hasOwnProperty("itemType"))
                object.itemType = message.itemType;
            if (message.skuId != null && message.hasOwnProperty("skuId"))
                object.skuId = message.skuId;
            if (message.skuCode != null && message.hasOwnProperty("skuCode"))
                object.skuCode = message.skuCode;
            if (message.productName != null && message.hasOwnProperty("productName"))
                object.productName = message.productName;
            if (message.spec != null && message.hasOwnProperty("spec"))
                object.spec = message.spec;
            if (message.unit != null && message.hasOwnProperty("unit"))
                object.unit = message.unit;
            if (message.unitPrice != null && message.hasOwnProperty("unitPrice"))
                object.unitPrice = options.json && !isFinite(message.unitPrice) ? String(message.unitPrice) : message.unitPrice;
            if (message.quantity != null && message.hasOwnProperty("quantity"))
                object.quantity = message.quantity;
            if (message.amount != null && message.hasOwnProperty("amount"))
                object.amount = options.json && !isFinite(message.amount) ? String(message.amount) : message.amount;
            if (message.remark != null && message.hasOwnProperty("remark"))
                object.remark = message.remark;
            return object;
        };

        /**
         * Converts this RepairOrderItem to JSON.
         * @function toJSON
         * @memberof pbCsms.RepairOrderItem
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RepairOrderItem.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for RepairOrderItem
         * @function getTypeUrl
         * @memberof pbCsms.RepairOrderItem
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RepairOrderItem.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.RepairOrderItem";
        };

        return RepairOrderItem;
    })();

    pbCsms.RepairRecord = (function() {

        /**
         * Properties of a RepairRecord.
         * @memberof pbCsms
         * @interface IRepairRecord
         * @property {number|Long|null} [id] RepairRecord id
         * @property {string|null} [createdAt] RepairRecord createdAt
         * @property {number|Long|null} [repairOrderId] RepairRecord repairOrderId
         * @property {string|null} [operatorId] RepairRecord operatorId
         * @property {string|null} [operatorName] RepairRecord operatorName
         * @property {number|null} [action] RepairRecord action
         * @property {string|null} [content] RepairRecord content
         * @property {string|null} [images] RepairRecord images
         * @property {string|null} [remark] RepairRecord remark
         */

        /**
         * Constructs a new RepairRecord.
         * @memberof pbCsms
         * @classdesc Represents a RepairRecord.
         * @implements IRepairRecord
         * @constructor
         * @param {pbCsms.IRepairRecord=} [properties] Properties to set
         */
        function RepairRecord(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RepairRecord id.
         * @member {number|Long} id
         * @memberof pbCsms.RepairRecord
         * @instance
         */
        RepairRecord.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * RepairRecord createdAt.
         * @member {string} createdAt
         * @memberof pbCsms.RepairRecord
         * @instance
         */
        RepairRecord.prototype.createdAt = "";

        /**
         * RepairRecord repairOrderId.
         * @member {number|Long} repairOrderId
         * @memberof pbCsms.RepairRecord
         * @instance
         */
        RepairRecord.prototype.repairOrderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * RepairRecord operatorId.
         * @member {string} operatorId
         * @memberof pbCsms.RepairRecord
         * @instance
         */
        RepairRecord.prototype.operatorId = "";

        /**
         * RepairRecord operatorName.
         * @member {string} operatorName
         * @memberof pbCsms.RepairRecord
         * @instance
         */
        RepairRecord.prototype.operatorName = "";

        /**
         * RepairRecord action.
         * @member {number} action
         * @memberof pbCsms.RepairRecord
         * @instance
         */
        RepairRecord.prototype.action = 0;

        /**
         * RepairRecord content.
         * @member {string} content
         * @memberof pbCsms.RepairRecord
         * @instance
         */
        RepairRecord.prototype.content = "";

        /**
         * RepairRecord images.
         * @member {string} images
         * @memberof pbCsms.RepairRecord
         * @instance
         */
        RepairRecord.prototype.images = "";

        /**
         * RepairRecord remark.
         * @member {string} remark
         * @memberof pbCsms.RepairRecord
         * @instance
         */
        RepairRecord.prototype.remark = "";

        /**
         * Creates a new RepairRecord instance using the specified properties.
         * @function create
         * @memberof pbCsms.RepairRecord
         * @static
         * @param {pbCsms.IRepairRecord=} [properties] Properties to set
         * @returns {pbCsms.RepairRecord} RepairRecord instance
         */
        RepairRecord.create = function create(properties) {
            return new RepairRecord(properties);
        };

        /**
         * Encodes the specified RepairRecord message. Does not implicitly {@link pbCsms.RepairRecord.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.RepairRecord
         * @static
         * @param {pbCsms.IRepairRecord} message RepairRecord message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepairRecord.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.createdAt != null && Object.hasOwnProperty.call(message, "createdAt"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.createdAt);
            if (message.repairOrderId != null && Object.hasOwnProperty.call(message, "repairOrderId"))
                writer.uint32(/* id 10, wireType 0 =*/80).int64(message.repairOrderId);
            if (message.operatorId != null && Object.hasOwnProperty.call(message, "operatorId"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.operatorId);
            if (message.operatorName != null && Object.hasOwnProperty.call(message, "operatorName"))
                writer.uint32(/* id 12, wireType 2 =*/98).string(message.operatorName);
            if (message.action != null && Object.hasOwnProperty.call(message, "action"))
                writer.uint32(/* id 13, wireType 0 =*/104).int32(message.action);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 14, wireType 2 =*/114).string(message.content);
            if (message.images != null && Object.hasOwnProperty.call(message, "images"))
                writer.uint32(/* id 15, wireType 2 =*/122).string(message.images);
            if (message.remark != null && Object.hasOwnProperty.call(message, "remark"))
                writer.uint32(/* id 16, wireType 2 =*/130).string(message.remark);
            return writer;
        };

        /**
         * Encodes the specified RepairRecord message, length delimited. Does not implicitly {@link pbCsms.RepairRecord.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.RepairRecord
         * @static
         * @param {pbCsms.IRepairRecord} message RepairRecord message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepairRecord.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RepairRecord message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.RepairRecord
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.RepairRecord} RepairRecord
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepairRecord.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.RepairRecord();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.createdAt = reader.string();
                        break;
                    }
                case 10: {
                        message.repairOrderId = reader.int64();
                        break;
                    }
                case 11: {
                        message.operatorId = reader.string();
                        break;
                    }
                case 12: {
                        message.operatorName = reader.string();
                        break;
                    }
                case 13: {
                        message.action = reader.int32();
                        break;
                    }
                case 14: {
                        message.content = reader.string();
                        break;
                    }
                case 15: {
                        message.images = reader.string();
                        break;
                    }
                case 16: {
                        message.remark = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RepairRecord message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.RepairRecord
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.RepairRecord} RepairRecord
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepairRecord.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RepairRecord message.
         * @function verify
         * @memberof pbCsms.RepairRecord
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RepairRecord.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                if (!$util.isString(message.createdAt))
                    return "createdAt: string expected";
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (!$util.isInteger(message.repairOrderId) && !(message.repairOrderId && $util.isInteger(message.repairOrderId.low) && $util.isInteger(message.repairOrderId.high)))
                    return "repairOrderId: integer|Long expected";
            if (message.operatorId != null && message.hasOwnProperty("operatorId"))
                if (!$util.isString(message.operatorId))
                    return "operatorId: string expected";
            if (message.operatorName != null && message.hasOwnProperty("operatorName"))
                if (!$util.isString(message.operatorName))
                    return "operatorName: string expected";
            if (message.action != null && message.hasOwnProperty("action"))
                if (!$util.isInteger(message.action))
                    return "action: integer expected";
            if (message.content != null && message.hasOwnProperty("content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.images != null && message.hasOwnProperty("images"))
                if (!$util.isString(message.images))
                    return "images: string expected";
            if (message.remark != null && message.hasOwnProperty("remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            return null;
        };

        /**
         * Creates a RepairRecord message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.RepairRecord
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.RepairRecord} RepairRecord
         */
        RepairRecord.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.RepairRecord)
                return object;
            var message = new $root.pbCsms.RepairRecord();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.createdAt != null)
                message.createdAt = String(object.createdAt);
            if (object.repairOrderId != null)
                if ($util.Long)
                    (message.repairOrderId = $util.Long.fromValue(object.repairOrderId)).unsigned = false;
                else if (typeof object.repairOrderId === "string")
                    message.repairOrderId = parseInt(object.repairOrderId, 10);
                else if (typeof object.repairOrderId === "number")
                    message.repairOrderId = object.repairOrderId;
                else if (typeof object.repairOrderId === "object")
                    message.repairOrderId = new $util.LongBits(object.repairOrderId.low >>> 0, object.repairOrderId.high >>> 0).toNumber();
            if (object.operatorId != null)
                message.operatorId = String(object.operatorId);
            if (object.operatorName != null)
                message.operatorName = String(object.operatorName);
            if (object.action != null)
                message.action = object.action | 0;
            if (object.content != null)
                message.content = String(object.content);
            if (object.images != null)
                message.images = String(object.images);
            if (object.remark != null)
                message.remark = String(object.remark);
            return message;
        };

        /**
         * Creates a plain object from a RepairRecord message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.RepairRecord
         * @static
         * @param {pbCsms.RepairRecord} message RepairRecord
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RepairRecord.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.createdAt = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.repairOrderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.repairOrderId = options.longs === String ? "0" : 0;
                object.operatorId = "";
                object.operatorName = "";
                object.action = 0;
                object.content = "";
                object.images = "";
                object.remark = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                object.createdAt = message.createdAt;
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (typeof message.repairOrderId === "number")
                    object.repairOrderId = options.longs === String ? String(message.repairOrderId) : message.repairOrderId;
                else
                    object.repairOrderId = options.longs === String ? $util.Long.prototype.toString.call(message.repairOrderId) : options.longs === Number ? new $util.LongBits(message.repairOrderId.low >>> 0, message.repairOrderId.high >>> 0).toNumber() : message.repairOrderId;
            if (message.operatorId != null && message.hasOwnProperty("operatorId"))
                object.operatorId = message.operatorId;
            if (message.operatorName != null && message.hasOwnProperty("operatorName"))
                object.operatorName = message.operatorName;
            if (message.action != null && message.hasOwnProperty("action"))
                object.action = message.action;
            if (message.content != null && message.hasOwnProperty("content"))
                object.content = message.content;
            if (message.images != null && message.hasOwnProperty("images"))
                object.images = message.images;
            if (message.remark != null && message.hasOwnProperty("remark"))
                object.remark = message.remark;
            return object;
        };

        /**
         * Converts this RepairRecord to JSON.
         * @function toJSON
         * @memberof pbCsms.RepairRecord
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RepairRecord.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for RepairRecord
         * @function getTypeUrl
         * @memberof pbCsms.RepairRecord
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RepairRecord.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.RepairRecord";
        };

        return RepairRecord;
    })();

    pbCsms.SparePartUsage = (function() {

        /**
         * Properties of a SparePartUsage.
         * @memberof pbCsms
         * @interface ISparePartUsage
         * @property {number|Long|null} [id] SparePartUsage id
         * @property {string|null} [createdAt] SparePartUsage createdAt
         * @property {number|Long|null} [repairOrderId] SparePartUsage repairOrderId
         * @property {string|null} [partSkuId] SparePartUsage partSkuId
         * @property {string|null} [partName] SparePartUsage partName
         * @property {number|null} [quantity] SparePartUsage quantity
         * @property {string|null} [operatorId] SparePartUsage operatorId
         * @property {string|null} [operatorName] SparePartUsage operatorName
         */

        /**
         * Constructs a new SparePartUsage.
         * @memberof pbCsms
         * @classdesc Represents a SparePartUsage.
         * @implements ISparePartUsage
         * @constructor
         * @param {pbCsms.ISparePartUsage=} [properties] Properties to set
         */
        function SparePartUsage(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SparePartUsage id.
         * @member {number|Long} id
         * @memberof pbCsms.SparePartUsage
         * @instance
         */
        SparePartUsage.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SparePartUsage createdAt.
         * @member {string} createdAt
         * @memberof pbCsms.SparePartUsage
         * @instance
         */
        SparePartUsage.prototype.createdAt = "";

        /**
         * SparePartUsage repairOrderId.
         * @member {number|Long} repairOrderId
         * @memberof pbCsms.SparePartUsage
         * @instance
         */
        SparePartUsage.prototype.repairOrderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SparePartUsage partSkuId.
         * @member {string} partSkuId
         * @memberof pbCsms.SparePartUsage
         * @instance
         */
        SparePartUsage.prototype.partSkuId = "";

        /**
         * SparePartUsage partName.
         * @member {string} partName
         * @memberof pbCsms.SparePartUsage
         * @instance
         */
        SparePartUsage.prototype.partName = "";

        /**
         * SparePartUsage quantity.
         * @member {number} quantity
         * @memberof pbCsms.SparePartUsage
         * @instance
         */
        SparePartUsage.prototype.quantity = 0;

        /**
         * SparePartUsage operatorId.
         * @member {string} operatorId
         * @memberof pbCsms.SparePartUsage
         * @instance
         */
        SparePartUsage.prototype.operatorId = "";

        /**
         * SparePartUsage operatorName.
         * @member {string} operatorName
         * @memberof pbCsms.SparePartUsage
         * @instance
         */
        SparePartUsage.prototype.operatorName = "";

        /**
         * Creates a new SparePartUsage instance using the specified properties.
         * @function create
         * @memberof pbCsms.SparePartUsage
         * @static
         * @param {pbCsms.ISparePartUsage=} [properties] Properties to set
         * @returns {pbCsms.SparePartUsage} SparePartUsage instance
         */
        SparePartUsage.create = function create(properties) {
            return new SparePartUsage(properties);
        };

        /**
         * Encodes the specified SparePartUsage message. Does not implicitly {@link pbCsms.SparePartUsage.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.SparePartUsage
         * @static
         * @param {pbCsms.ISparePartUsage} message SparePartUsage message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SparePartUsage.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.createdAt != null && Object.hasOwnProperty.call(message, "createdAt"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.createdAt);
            if (message.repairOrderId != null && Object.hasOwnProperty.call(message, "repairOrderId"))
                writer.uint32(/* id 10, wireType 0 =*/80).int64(message.repairOrderId);
            if (message.partSkuId != null && Object.hasOwnProperty.call(message, "partSkuId"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.partSkuId);
            if (message.partName != null && Object.hasOwnProperty.call(message, "partName"))
                writer.uint32(/* id 12, wireType 2 =*/98).string(message.partName);
            if (message.quantity != null && Object.hasOwnProperty.call(message, "quantity"))
                writer.uint32(/* id 13, wireType 0 =*/104).int32(message.quantity);
            if (message.operatorId != null && Object.hasOwnProperty.call(message, "operatorId"))
                writer.uint32(/* id 14, wireType 2 =*/114).string(message.operatorId);
            if (message.operatorName != null && Object.hasOwnProperty.call(message, "operatorName"))
                writer.uint32(/* id 15, wireType 2 =*/122).string(message.operatorName);
            return writer;
        };

        /**
         * Encodes the specified SparePartUsage message, length delimited. Does not implicitly {@link pbCsms.SparePartUsage.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.SparePartUsage
         * @static
         * @param {pbCsms.ISparePartUsage} message SparePartUsage message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SparePartUsage.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SparePartUsage message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.SparePartUsage
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.SparePartUsage} SparePartUsage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SparePartUsage.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.SparePartUsage();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.createdAt = reader.string();
                        break;
                    }
                case 10: {
                        message.repairOrderId = reader.int64();
                        break;
                    }
                case 11: {
                        message.partSkuId = reader.string();
                        break;
                    }
                case 12: {
                        message.partName = reader.string();
                        break;
                    }
                case 13: {
                        message.quantity = reader.int32();
                        break;
                    }
                case 14: {
                        message.operatorId = reader.string();
                        break;
                    }
                case 15: {
                        message.operatorName = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SparePartUsage message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.SparePartUsage
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.SparePartUsage} SparePartUsage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SparePartUsage.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SparePartUsage message.
         * @function verify
         * @memberof pbCsms.SparePartUsage
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SparePartUsage.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                if (!$util.isString(message.createdAt))
                    return "createdAt: string expected";
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (!$util.isInteger(message.repairOrderId) && !(message.repairOrderId && $util.isInteger(message.repairOrderId.low) && $util.isInteger(message.repairOrderId.high)))
                    return "repairOrderId: integer|Long expected";
            if (message.partSkuId != null && message.hasOwnProperty("partSkuId"))
                if (!$util.isString(message.partSkuId))
                    return "partSkuId: string expected";
            if (message.partName != null && message.hasOwnProperty("partName"))
                if (!$util.isString(message.partName))
                    return "partName: string expected";
            if (message.quantity != null && message.hasOwnProperty("quantity"))
                if (!$util.isInteger(message.quantity))
                    return "quantity: integer expected";
            if (message.operatorId != null && message.hasOwnProperty("operatorId"))
                if (!$util.isString(message.operatorId))
                    return "operatorId: string expected";
            if (message.operatorName != null && message.hasOwnProperty("operatorName"))
                if (!$util.isString(message.operatorName))
                    return "operatorName: string expected";
            return null;
        };

        /**
         * Creates a SparePartUsage message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.SparePartUsage
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.SparePartUsage} SparePartUsage
         */
        SparePartUsage.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.SparePartUsage)
                return object;
            var message = new $root.pbCsms.SparePartUsage();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.createdAt != null)
                message.createdAt = String(object.createdAt);
            if (object.repairOrderId != null)
                if ($util.Long)
                    (message.repairOrderId = $util.Long.fromValue(object.repairOrderId)).unsigned = false;
                else if (typeof object.repairOrderId === "string")
                    message.repairOrderId = parseInt(object.repairOrderId, 10);
                else if (typeof object.repairOrderId === "number")
                    message.repairOrderId = object.repairOrderId;
                else if (typeof object.repairOrderId === "object")
                    message.repairOrderId = new $util.LongBits(object.repairOrderId.low >>> 0, object.repairOrderId.high >>> 0).toNumber();
            if (object.partSkuId != null)
                message.partSkuId = String(object.partSkuId);
            if (object.partName != null)
                message.partName = String(object.partName);
            if (object.quantity != null)
                message.quantity = object.quantity | 0;
            if (object.operatorId != null)
                message.operatorId = String(object.operatorId);
            if (object.operatorName != null)
                message.operatorName = String(object.operatorName);
            return message;
        };

        /**
         * Creates a plain object from a SparePartUsage message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.SparePartUsage
         * @static
         * @param {pbCsms.SparePartUsage} message SparePartUsage
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SparePartUsage.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.createdAt = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.repairOrderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.repairOrderId = options.longs === String ? "0" : 0;
                object.partSkuId = "";
                object.partName = "";
                object.quantity = 0;
                object.operatorId = "";
                object.operatorName = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                object.createdAt = message.createdAt;
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (typeof message.repairOrderId === "number")
                    object.repairOrderId = options.longs === String ? String(message.repairOrderId) : message.repairOrderId;
                else
                    object.repairOrderId = options.longs === String ? $util.Long.prototype.toString.call(message.repairOrderId) : options.longs === Number ? new $util.LongBits(message.repairOrderId.low >>> 0, message.repairOrderId.high >>> 0).toNumber() : message.repairOrderId;
            if (message.partSkuId != null && message.hasOwnProperty("partSkuId"))
                object.partSkuId = message.partSkuId;
            if (message.partName != null && message.hasOwnProperty("partName"))
                object.partName = message.partName;
            if (message.quantity != null && message.hasOwnProperty("quantity"))
                object.quantity = message.quantity;
            if (message.operatorId != null && message.hasOwnProperty("operatorId"))
                object.operatorId = message.operatorId;
            if (message.operatorName != null && message.hasOwnProperty("operatorName"))
                object.operatorName = message.operatorName;
            return object;
        };

        /**
         * Converts this SparePartUsage to JSON.
         * @function toJSON
         * @memberof pbCsms.SparePartUsage
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SparePartUsage.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for SparePartUsage
         * @function getTypeUrl
         * @memberof pbCsms.SparePartUsage
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SparePartUsage.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.SparePartUsage";
        };

        return SparePartUsage;
    })();

    pbCsms.RepairOrderImage = (function() {

        /**
         * Properties of a RepairOrderImage.
         * @memberof pbCsms
         * @interface IRepairOrderImage
         * @property {number|Long|null} [id] RepairOrderImage id
         * @property {string|null} [createdAt] RepairOrderImage createdAt
         * @property {number|Long|null} [repairOrderId] RepairOrderImage repairOrderId
         * @property {string|null} [url] RepairOrderImage url
         * @property {number|null} [type] RepairOrderImage type
         * @property {number|null} [sort] RepairOrderImage sort
         * @property {string|null} [description] RepairOrderImage description
         * @property {string|null} [operatorId] RepairOrderImage operatorId
         * @property {string|null} [operatorName] RepairOrderImage operatorName
         */

        /**
         * Constructs a new RepairOrderImage.
         * @memberof pbCsms
         * @classdesc Represents a RepairOrderImage.
         * @implements IRepairOrderImage
         * @constructor
         * @param {pbCsms.IRepairOrderImage=} [properties] Properties to set
         */
        function RepairOrderImage(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RepairOrderImage id.
         * @member {number|Long} id
         * @memberof pbCsms.RepairOrderImage
         * @instance
         */
        RepairOrderImage.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * RepairOrderImage createdAt.
         * @member {string} createdAt
         * @memberof pbCsms.RepairOrderImage
         * @instance
         */
        RepairOrderImage.prototype.createdAt = "";

        /**
         * RepairOrderImage repairOrderId.
         * @member {number|Long} repairOrderId
         * @memberof pbCsms.RepairOrderImage
         * @instance
         */
        RepairOrderImage.prototype.repairOrderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * RepairOrderImage url.
         * @member {string} url
         * @memberof pbCsms.RepairOrderImage
         * @instance
         */
        RepairOrderImage.prototype.url = "";

        /**
         * RepairOrderImage type.
         * @member {number} type
         * @memberof pbCsms.RepairOrderImage
         * @instance
         */
        RepairOrderImage.prototype.type = 0;

        /**
         * RepairOrderImage sort.
         * @member {number} sort
         * @memberof pbCsms.RepairOrderImage
         * @instance
         */
        RepairOrderImage.prototype.sort = 0;

        /**
         * RepairOrderImage description.
         * @member {string} description
         * @memberof pbCsms.RepairOrderImage
         * @instance
         */
        RepairOrderImage.prototype.description = "";

        /**
         * RepairOrderImage operatorId.
         * @member {string} operatorId
         * @memberof pbCsms.RepairOrderImage
         * @instance
         */
        RepairOrderImage.prototype.operatorId = "";

        /**
         * RepairOrderImage operatorName.
         * @member {string} operatorName
         * @memberof pbCsms.RepairOrderImage
         * @instance
         */
        RepairOrderImage.prototype.operatorName = "";

        /**
         * Creates a new RepairOrderImage instance using the specified properties.
         * @function create
         * @memberof pbCsms.RepairOrderImage
         * @static
         * @param {pbCsms.IRepairOrderImage=} [properties] Properties to set
         * @returns {pbCsms.RepairOrderImage} RepairOrderImage instance
         */
        RepairOrderImage.create = function create(properties) {
            return new RepairOrderImage(properties);
        };

        /**
         * Encodes the specified RepairOrderImage message. Does not implicitly {@link pbCsms.RepairOrderImage.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.RepairOrderImage
         * @static
         * @param {pbCsms.IRepairOrderImage} message RepairOrderImage message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepairOrderImage.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.createdAt != null && Object.hasOwnProperty.call(message, "createdAt"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.createdAt);
            if (message.repairOrderId != null && Object.hasOwnProperty.call(message, "repairOrderId"))
                writer.uint32(/* id 10, wireType 0 =*/80).int64(message.repairOrderId);
            if (message.url != null && Object.hasOwnProperty.call(message, "url"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.url);
            if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                writer.uint32(/* id 12, wireType 0 =*/96).int32(message.type);
            if (message.sort != null && Object.hasOwnProperty.call(message, "sort"))
                writer.uint32(/* id 13, wireType 0 =*/104).int32(message.sort);
            if (message.description != null && Object.hasOwnProperty.call(message, "description"))
                writer.uint32(/* id 14, wireType 2 =*/114).string(message.description);
            if (message.operatorId != null && Object.hasOwnProperty.call(message, "operatorId"))
                writer.uint32(/* id 15, wireType 2 =*/122).string(message.operatorId);
            if (message.operatorName != null && Object.hasOwnProperty.call(message, "operatorName"))
                writer.uint32(/* id 16, wireType 2 =*/130).string(message.operatorName);
            return writer;
        };

        /**
         * Encodes the specified RepairOrderImage message, length delimited. Does not implicitly {@link pbCsms.RepairOrderImage.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.RepairOrderImage
         * @static
         * @param {pbCsms.IRepairOrderImage} message RepairOrderImage message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepairOrderImage.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RepairOrderImage message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.RepairOrderImage
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.RepairOrderImage} RepairOrderImage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepairOrderImage.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.RepairOrderImage();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.createdAt = reader.string();
                        break;
                    }
                case 10: {
                        message.repairOrderId = reader.int64();
                        break;
                    }
                case 11: {
                        message.url = reader.string();
                        break;
                    }
                case 12: {
                        message.type = reader.int32();
                        break;
                    }
                case 13: {
                        message.sort = reader.int32();
                        break;
                    }
                case 14: {
                        message.description = reader.string();
                        break;
                    }
                case 15: {
                        message.operatorId = reader.string();
                        break;
                    }
                case 16: {
                        message.operatorName = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RepairOrderImage message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.RepairOrderImage
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.RepairOrderImage} RepairOrderImage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepairOrderImage.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RepairOrderImage message.
         * @function verify
         * @memberof pbCsms.RepairOrderImage
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RepairOrderImage.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                if (!$util.isString(message.createdAt))
                    return "createdAt: string expected";
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (!$util.isInteger(message.repairOrderId) && !(message.repairOrderId && $util.isInteger(message.repairOrderId.low) && $util.isInteger(message.repairOrderId.high)))
                    return "repairOrderId: integer|Long expected";
            if (message.url != null && message.hasOwnProperty("url"))
                if (!$util.isString(message.url))
                    return "url: string expected";
            if (message.type != null && message.hasOwnProperty("type"))
                if (!$util.isInteger(message.type))
                    return "type: integer expected";
            if (message.sort != null && message.hasOwnProperty("sort"))
                if (!$util.isInteger(message.sort))
                    return "sort: integer expected";
            if (message.description != null && message.hasOwnProperty("description"))
                if (!$util.isString(message.description))
                    return "description: string expected";
            if (message.operatorId != null && message.hasOwnProperty("operatorId"))
                if (!$util.isString(message.operatorId))
                    return "operatorId: string expected";
            if (message.operatorName != null && message.hasOwnProperty("operatorName"))
                if (!$util.isString(message.operatorName))
                    return "operatorName: string expected";
            return null;
        };

        /**
         * Creates a RepairOrderImage message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.RepairOrderImage
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.RepairOrderImage} RepairOrderImage
         */
        RepairOrderImage.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.RepairOrderImage)
                return object;
            var message = new $root.pbCsms.RepairOrderImage();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.createdAt != null)
                message.createdAt = String(object.createdAt);
            if (object.repairOrderId != null)
                if ($util.Long)
                    (message.repairOrderId = $util.Long.fromValue(object.repairOrderId)).unsigned = false;
                else if (typeof object.repairOrderId === "string")
                    message.repairOrderId = parseInt(object.repairOrderId, 10);
                else if (typeof object.repairOrderId === "number")
                    message.repairOrderId = object.repairOrderId;
                else if (typeof object.repairOrderId === "object")
                    message.repairOrderId = new $util.LongBits(object.repairOrderId.low >>> 0, object.repairOrderId.high >>> 0).toNumber();
            if (object.url != null)
                message.url = String(object.url);
            if (object.type != null)
                message.type = object.type | 0;
            if (object.sort != null)
                message.sort = object.sort | 0;
            if (object.description != null)
                message.description = String(object.description);
            if (object.operatorId != null)
                message.operatorId = String(object.operatorId);
            if (object.operatorName != null)
                message.operatorName = String(object.operatorName);
            return message;
        };

        /**
         * Creates a plain object from a RepairOrderImage message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.RepairOrderImage
         * @static
         * @param {pbCsms.RepairOrderImage} message RepairOrderImage
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RepairOrderImage.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.createdAt = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.repairOrderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.repairOrderId = options.longs === String ? "0" : 0;
                object.url = "";
                object.type = 0;
                object.sort = 0;
                object.description = "";
                object.operatorId = "";
                object.operatorName = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                object.createdAt = message.createdAt;
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (typeof message.repairOrderId === "number")
                    object.repairOrderId = options.longs === String ? String(message.repairOrderId) : message.repairOrderId;
                else
                    object.repairOrderId = options.longs === String ? $util.Long.prototype.toString.call(message.repairOrderId) : options.longs === Number ? new $util.LongBits(message.repairOrderId.low >>> 0, message.repairOrderId.high >>> 0).toNumber() : message.repairOrderId;
            if (message.url != null && message.hasOwnProperty("url"))
                object.url = message.url;
            if (message.type != null && message.hasOwnProperty("type"))
                object.type = message.type;
            if (message.sort != null && message.hasOwnProperty("sort"))
                object.sort = message.sort;
            if (message.description != null && message.hasOwnProperty("description"))
                object.description = message.description;
            if (message.operatorId != null && message.hasOwnProperty("operatorId"))
                object.operatorId = message.operatorId;
            if (message.operatorName != null && message.hasOwnProperty("operatorName"))
                object.operatorName = message.operatorName;
            return object;
        };

        /**
         * Converts this RepairOrderImage to JSON.
         * @function toJSON
         * @memberof pbCsms.RepairOrderImage
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RepairOrderImage.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for RepairOrderImage
         * @function getTypeUrl
         * @memberof pbCsms.RepairOrderImage
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RepairOrderImage.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.RepairOrderImage";
        };

        return RepairOrderImage;
    })();

    pbCsms.CsmsService = (function() {

        /**
         * Constructs a new CsmsService service.
         * @memberof pbCsms
         * @classdesc Represents a CsmsService
         * @extends $protobuf.rpc.Service
         * @constructor
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         */
        function CsmsService(rpcImpl, requestDelimited, responseDelimited) {
            $protobuf.rpc.Service.call(this, rpcImpl, requestDelimited, responseDelimited);
        }

        (CsmsService.prototype = Object.create($protobuf.rpc.Service.prototype)).constructor = CsmsService;

        /**
         * Creates new CsmsService service using the specified rpc implementation.
         * @function create
         * @memberof pbCsms.CsmsService
         * @static
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         * @returns {CsmsService} RPC service. Useful where requests and/or responses are streamed.
         */
        CsmsService.create = function create(rpcImpl, requestDelimited, responseDelimited) {
            return new this(rpcImpl, requestDelimited, responseDelimited);
        };

        /**
         * Callback as used by {@link pbCsms.CsmsService#createCustomer}.
         * @memberof pbCsms.CsmsService
         * @typedef CreateCustomerCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls CreateCustomer.
         * @function createCustomer
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.ICreateCustomerArgs} request CreateCustomerArgs message or plain object
         * @param {pbCsms.CsmsService.CreateCustomerCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.createCustomer = function createCustomer(request, callback) {
            return this.rpcCall(createCustomer, $root.pbCsms.CreateCustomerArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "CreateCustomer" });

        /**
         * Calls CreateCustomer.
         * @function createCustomer
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.ICreateCustomerArgs} request CreateCustomerArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#updateCustomer}.
         * @memberof pbCsms.CsmsService
         * @typedef UpdateCustomerCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls UpdateCustomer.
         * @function updateCustomer
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IUpdateCustomerArgs} request UpdateCustomerArgs message or plain object
         * @param {pbCsms.CsmsService.UpdateCustomerCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.updateCustomer = function updateCustomer(request, callback) {
            return this.rpcCall(updateCustomer, $root.pbCsms.UpdateCustomerArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "UpdateCustomer" });

        /**
         * Calls UpdateCustomer.
         * @function updateCustomer
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IUpdateCustomerArgs} request UpdateCustomerArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#deleteCustomer}.
         * @memberof pbCsms.CsmsService
         * @typedef DeleteCustomerCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls DeleteCustomer.
         * @function deleteCustomer
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbCsms.CsmsService.DeleteCustomerCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.deleteCustomer = function deleteCustomer(request, callback) {
            return this.rpcCall(deleteCustomer, $root.pbcommon.IdArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "DeleteCustomer" });

        /**
         * Calls DeleteCustomer.
         * @function deleteCustomer
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#findCustomerById}.
         * @memberof pbCsms.CsmsService
         * @typedef FindCustomerByIdCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbCsms.FindCustomerByIdReply} [response] FindCustomerByIdReply
         */

        /**
         * Calls FindCustomerById.
         * @function findCustomerById
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbCsms.CsmsService.FindCustomerByIdCallback} callback Node-style callback called with the error, if any, and FindCustomerByIdReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.findCustomerById = function findCustomerById(request, callback) {
            return this.rpcCall(findCustomerById, $root.pbcommon.IdArgs, $root.pbCsms.FindCustomerByIdReply, request, callback);
        }, "name", { value: "FindCustomerById" });

        /**
         * Calls FindCustomerById.
         * @function findCustomerById
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbCsms.FindCustomerByIdReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#findCustomerList}.
         * @memberof pbCsms.CsmsService
         * @typedef FindCustomerListCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbCsms.FindCustomerReply} [response] FindCustomerReply
         */

        /**
         * Calls FindCustomerList.
         * @function findCustomerList
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IFindCustomerListArgs} request FindCustomerListArgs message or plain object
         * @param {pbCsms.CsmsService.FindCustomerListCallback} callback Node-style callback called with the error, if any, and FindCustomerReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.findCustomerList = function findCustomerList(request, callback) {
            return this.rpcCall(findCustomerList, $root.pbCsms.FindCustomerListArgs, $root.pbCsms.FindCustomerReply, request, callback);
        }, "name", { value: "FindCustomerList" });

        /**
         * Calls FindCustomerList.
         * @function findCustomerList
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IFindCustomerListArgs} request FindCustomerListArgs message or plain object
         * @returns {Promise<pbCsms.FindCustomerReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#createRepairOrder}.
         * @memberof pbCsms.CsmsService
         * @typedef CreateRepairOrderCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls CreateRepairOrder.
         * @function createRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.ICreateRepairOrderArgs} request CreateRepairOrderArgs message or plain object
         * @param {pbCsms.CsmsService.CreateRepairOrderCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.createRepairOrder = function createRepairOrder(request, callback) {
            return this.rpcCall(createRepairOrder, $root.pbCsms.CreateRepairOrderArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "CreateRepairOrder" });

        /**
         * Calls CreateRepairOrder.
         * @function createRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.ICreateRepairOrderArgs} request CreateRepairOrderArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#updateRepairOrder}.
         * @memberof pbCsms.CsmsService
         * @typedef UpdateRepairOrderCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls UpdateRepairOrder.
         * @function updateRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IRepairOrder} request RepairOrder message or plain object
         * @param {pbCsms.CsmsService.UpdateRepairOrderCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.updateRepairOrder = function updateRepairOrder(request, callback) {
            return this.rpcCall(updateRepairOrder, $root.pbCsms.RepairOrder, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "UpdateRepairOrder" });

        /**
         * Calls UpdateRepairOrder.
         * @function updateRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IRepairOrder} request RepairOrder message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#deleteRepairOrder}.
         * @memberof pbCsms.CsmsService
         * @typedef DeleteRepairOrderCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls DeleteRepairOrder.
         * @function deleteRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbCsms.CsmsService.DeleteRepairOrderCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.deleteRepairOrder = function deleteRepairOrder(request, callback) {
            return this.rpcCall(deleteRepairOrder, $root.pbcommon.IdArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "DeleteRepairOrder" });

        /**
         * Calls DeleteRepairOrder.
         * @function deleteRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#findRepairOrderById}.
         * @memberof pbCsms.CsmsService
         * @typedef FindRepairOrderByIdCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbCsms.FindRepairOrderByIdReply} [response] FindRepairOrderByIdReply
         */

        /**
         * Calls FindRepairOrderById.
         * @function findRepairOrderById
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbCsms.CsmsService.FindRepairOrderByIdCallback} callback Node-style callback called with the error, if any, and FindRepairOrderByIdReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.findRepairOrderById = function findRepairOrderById(request, callback) {
            return this.rpcCall(findRepairOrderById, $root.pbcommon.IdArgs, $root.pbCsms.FindRepairOrderByIdReply, request, callback);
        }, "name", { value: "FindRepairOrderById" });

        /**
         * Calls FindRepairOrderById.
         * @function findRepairOrderById
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbCsms.FindRepairOrderByIdReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#findRepairOrderList}.
         * @memberof pbCsms.CsmsService
         * @typedef FindRepairOrderListCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbCsms.FindRepairOrderReply} [response] FindRepairOrderReply
         */

        /**
         * Calls FindRepairOrderList.
         * @function findRepairOrderList
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IFindRepairOrderArgs} request FindRepairOrderArgs message or plain object
         * @param {pbCsms.CsmsService.FindRepairOrderListCallback} callback Node-style callback called with the error, if any, and FindRepairOrderReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.findRepairOrderList = function findRepairOrderList(request, callback) {
            return this.rpcCall(findRepairOrderList, $root.pbCsms.FindRepairOrderArgs, $root.pbCsms.FindRepairOrderReply, request, callback);
        }, "name", { value: "FindRepairOrderList" });

        /**
         * Calls FindRepairOrderList.
         * @function findRepairOrderList
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IFindRepairOrderArgs} request FindRepairOrderArgs message or plain object
         * @returns {Promise<pbCsms.FindRepairOrderReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#findRepairOrderItems}.
         * @memberof pbCsms.CsmsService
         * @typedef FindRepairOrderItemsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbCsms.FindRepairOrderItemReply} [response] FindRepairOrderItemReply
         */

        /**
         * Calls FindRepairOrderItems.
         * @function findRepairOrderItems
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbCsms.CsmsService.FindRepairOrderItemsCallback} callback Node-style callback called with the error, if any, and FindRepairOrderItemReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.findRepairOrderItems = function findRepairOrderItems(request, callback) {
            return this.rpcCall(findRepairOrderItems, $root.pbcommon.IdArgs, $root.pbCsms.FindRepairOrderItemReply, request, callback);
        }, "name", { value: "FindRepairOrderItems" });

        /**
         * Calls FindRepairOrderItems.
         * @function findRepairOrderItems
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbCsms.FindRepairOrderItemReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#findRepairOrderItemsByOrderIds}.
         * @memberof pbCsms.CsmsService
         * @typedef FindRepairOrderItemsByOrderIdsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbCsms.FindRepairOrderItemsByOrderIdsReply} [response] FindRepairOrderItemsByOrderIdsReply
         */

        /**
         * Calls FindRepairOrderItemsByOrderIds.
         * @function findRepairOrderItemsByOrderIds
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IFindRepairOrderItemsByOrderIdsArgs} request FindRepairOrderItemsByOrderIdsArgs message or plain object
         * @param {pbCsms.CsmsService.FindRepairOrderItemsByOrderIdsCallback} callback Node-style callback called with the error, if any, and FindRepairOrderItemsByOrderIdsReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.findRepairOrderItemsByOrderIds = function findRepairOrderItemsByOrderIds(request, callback) {
            return this.rpcCall(findRepairOrderItemsByOrderIds, $root.pbCsms.FindRepairOrderItemsByOrderIdsArgs, $root.pbCsms.FindRepairOrderItemsByOrderIdsReply, request, callback);
        }, "name", { value: "FindRepairOrderItemsByOrderIds" });

        /**
         * Calls FindRepairOrderItemsByOrderIds.
         * @function findRepairOrderItemsByOrderIds
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IFindRepairOrderItemsByOrderIdsArgs} request FindRepairOrderItemsByOrderIdsArgs message or plain object
         * @returns {Promise<pbCsms.FindRepairOrderItemsByOrderIdsReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#updateRepairOrderItems}.
         * @memberof pbCsms.CsmsService
         * @typedef UpdateRepairOrderItemsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls UpdateRepairOrderItems.
         * @function updateRepairOrderItems
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IUpdateRepairOrderItemsArgs} request UpdateRepairOrderItemsArgs message or plain object
         * @param {pbCsms.CsmsService.UpdateRepairOrderItemsCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.updateRepairOrderItems = function updateRepairOrderItems(request, callback) {
            return this.rpcCall(updateRepairOrderItems, $root.pbCsms.UpdateRepairOrderItemsArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "UpdateRepairOrderItems" });

        /**
         * Calls UpdateRepairOrderItems.
         * @function updateRepairOrderItems
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IUpdateRepairOrderItemsArgs} request UpdateRepairOrderItemsArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#updateRepairOrderCustomer}.
         * @memberof pbCsms.CsmsService
         * @typedef UpdateRepairOrderCustomerCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls UpdateRepairOrderCustomer.
         * @function updateRepairOrderCustomer
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IUpdateRepairOrderCustomerArgs} request UpdateRepairOrderCustomerArgs message or plain object
         * @param {pbCsms.CsmsService.UpdateRepairOrderCustomerCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.updateRepairOrderCustomer = function updateRepairOrderCustomer(request, callback) {
            return this.rpcCall(updateRepairOrderCustomer, $root.pbCsms.UpdateRepairOrderCustomerArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "UpdateRepairOrderCustomer" });

        /**
         * Calls UpdateRepairOrderCustomer.
         * @function updateRepairOrderCustomer
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IUpdateRepairOrderCustomerArgs} request UpdateRepairOrderCustomerArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#acceptRepairOrder}.
         * @memberof pbCsms.CsmsService
         * @typedef AcceptRepairOrderCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls AcceptRepairOrder.
         * @function acceptRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IAcceptRepairOrderArgs} request AcceptRepairOrderArgs message or plain object
         * @param {pbCsms.CsmsService.AcceptRepairOrderCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.acceptRepairOrder = function acceptRepairOrder(request, callback) {
            return this.rpcCall(acceptRepairOrder, $root.pbCsms.AcceptRepairOrderArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "AcceptRepairOrder" });

        /**
         * Calls AcceptRepairOrder.
         * @function acceptRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IAcceptRepairOrderArgs} request AcceptRepairOrderArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#assignRepairOrder}.
         * @memberof pbCsms.CsmsService
         * @typedef AssignRepairOrderCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls AssignRepairOrder.
         * @function assignRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IAssignRepairOrderArgs} request AssignRepairOrderArgs message or plain object
         * @param {pbCsms.CsmsService.AssignRepairOrderCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.assignRepairOrder = function assignRepairOrder(request, callback) {
            return this.rpcCall(assignRepairOrder, $root.pbCsms.AssignRepairOrderArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "AssignRepairOrder" });

        /**
         * Calls AssignRepairOrder.
         * @function assignRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IAssignRepairOrderArgs} request AssignRepairOrderArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#startRepair}.
         * @memberof pbCsms.CsmsService
         * @typedef StartRepairCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls StartRepair.
         * @function startRepair
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbCsms.CsmsService.StartRepairCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.startRepair = function startRepair(request, callback) {
            return this.rpcCall(startRepair, $root.pbcommon.IdArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "StartRepair" });

        /**
         * Calls StartRepair.
         * @function startRepair
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#completeRepair}.
         * @memberof pbCsms.CsmsService
         * @typedef CompleteRepairCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls CompleteRepair.
         * @function completeRepair
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.ICompleteRepairOrderArgs} request CompleteRepairOrderArgs message or plain object
         * @param {pbCsms.CsmsService.CompleteRepairCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.completeRepair = function completeRepair(request, callback) {
            return this.rpcCall(completeRepair, $root.pbCsms.CompleteRepairOrderArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "CompleteRepair" });

        /**
         * Calls CompleteRepair.
         * @function completeRepair
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.ICompleteRepairOrderArgs} request CompleteRepairOrderArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#cancelRepairOrder}.
         * @memberof pbCsms.CsmsService
         * @typedef CancelRepairOrderCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls CancelRepairOrder.
         * @function cancelRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbCsms.CsmsService.CancelRepairOrderCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.cancelRepairOrder = function cancelRepairOrder(request, callback) {
            return this.rpcCall(cancelRepairOrder, $root.pbcommon.IdArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "CancelRepairOrder" });

        /**
         * Calls CancelRepairOrder.
         * @function cancelRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#quoteRepairOrder}.
         * @memberof pbCsms.CsmsService
         * @typedef QuoteRepairOrderCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls QuoteRepairOrder.
         * @function quoteRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IQuoteRepairOrderArgs} request QuoteRepairOrderArgs message or plain object
         * @param {pbCsms.CsmsService.QuoteRepairOrderCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.quoteRepairOrder = function quoteRepairOrder(request, callback) {
            return this.rpcCall(quoteRepairOrder, $root.pbCsms.QuoteRepairOrderArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "QuoteRepairOrder" });

        /**
         * Calls QuoteRepairOrder.
         * @function quoteRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IQuoteRepairOrderArgs} request QuoteRepairOrderArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#approveRepairOrder}.
         * @memberof pbCsms.CsmsService
         * @typedef ApproveRepairOrderCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls ApproveRepairOrder.
         * @function approveRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IApproveRepairOrderArgs} request ApproveRepairOrderArgs message or plain object
         * @param {pbCsms.CsmsService.ApproveRepairOrderCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.approveRepairOrder = function approveRepairOrder(request, callback) {
            return this.rpcCall(approveRepairOrder, $root.pbCsms.ApproveRepairOrderArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "ApproveRepairOrder" });

        /**
         * Calls ApproveRepairOrder.
         * @function approveRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IApproveRepairOrderArgs} request ApproveRepairOrderArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#payRepairOrder}.
         * @memberof pbCsms.CsmsService
         * @typedef PayRepairOrderCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls PayRepairOrder.
         * @function payRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IPayRepairOrderArgs} request PayRepairOrderArgs message or plain object
         * @param {pbCsms.CsmsService.PayRepairOrderCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.payRepairOrder = function payRepairOrder(request, callback) {
            return this.rpcCall(payRepairOrder, $root.pbCsms.PayRepairOrderArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "PayRepairOrder" });

        /**
         * Calls PayRepairOrder.
         * @function payRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IPayRepairOrderArgs} request PayRepairOrderArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#pickUpRepairOrder}.
         * @memberof pbCsms.CsmsService
         * @typedef PickUpRepairOrderCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls PickUpRepairOrder.
         * @function pickUpRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbCsms.CsmsService.PickUpRepairOrderCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.pickUpRepairOrder = function pickUpRepairOrder(request, callback) {
            return this.rpcCall(pickUpRepairOrder, $root.pbcommon.IdArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "PickUpRepairOrder" });

        /**
         * Calls PickUpRepairOrder.
         * @function pickUpRepairOrder
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#findRepairRecordList}.
         * @memberof pbCsms.CsmsService
         * @typedef FindRepairRecordListCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbCsms.FindRepairRecordReply} [response] FindRepairRecordReply
         */

        /**
         * Calls FindRepairRecordList.
         * @function findRepairRecordList
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IFindRepairRecordArgs} request FindRepairRecordArgs message or plain object
         * @param {pbCsms.CsmsService.FindRepairRecordListCallback} callback Node-style callback called with the error, if any, and FindRepairRecordReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.findRepairRecordList = function findRepairRecordList(request, callback) {
            return this.rpcCall(findRepairRecordList, $root.pbCsms.FindRepairRecordArgs, $root.pbCsms.FindRepairRecordReply, request, callback);
        }, "name", { value: "FindRepairRecordList" });

        /**
         * Calls FindRepairRecordList.
         * @function findRepairRecordList
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IFindRepairRecordArgs} request FindRepairRecordArgs message or plain object
         * @returns {Promise<pbCsms.FindRepairRecordReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#useSparePart}.
         * @memberof pbCsms.CsmsService
         * @typedef UseSparePartCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls UseSparePart.
         * @function useSparePart
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IUseSparePartArgs} request UseSparePartArgs message or plain object
         * @param {pbCsms.CsmsService.UseSparePartCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.useSparePart = function useSparePart(request, callback) {
            return this.rpcCall(useSparePart, $root.pbCsms.UseSparePartArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "UseSparePart" });

        /**
         * Calls UseSparePart.
         * @function useSparePart
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IUseSparePartArgs} request UseSparePartArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#findSparePartUsageList}.
         * @memberof pbCsms.CsmsService
         * @typedef FindSparePartUsageListCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbCsms.FindSparePartUsageReply} [response] FindSparePartUsageReply
         */

        /**
         * Calls FindSparePartUsageList.
         * @function findSparePartUsageList
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IFindSparePartUsageArgs} request FindSparePartUsageArgs message or plain object
         * @param {pbCsms.CsmsService.FindSparePartUsageListCallback} callback Node-style callback called with the error, if any, and FindSparePartUsageReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.findSparePartUsageList = function findSparePartUsageList(request, callback) {
            return this.rpcCall(findSparePartUsageList, $root.pbCsms.FindSparePartUsageArgs, $root.pbCsms.FindSparePartUsageReply, request, callback);
        }, "name", { value: "FindSparePartUsageList" });

        /**
         * Calls FindSparePartUsageList.
         * @function findSparePartUsageList
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IFindSparePartUsageArgs} request FindSparePartUsageArgs message or plain object
         * @returns {Promise<pbCsms.FindSparePartUsageReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#uploadRepairOrderImage}.
         * @memberof pbCsms.CsmsService
         * @typedef UploadRepairOrderImageCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls UploadRepairOrderImage.
         * @function uploadRepairOrderImage
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IUploadRepairOrderImageArgs} request UploadRepairOrderImageArgs message or plain object
         * @param {pbCsms.CsmsService.UploadRepairOrderImageCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.uploadRepairOrderImage = function uploadRepairOrderImage(request, callback) {
            return this.rpcCall(uploadRepairOrderImage, $root.pbCsms.UploadRepairOrderImageArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "UploadRepairOrderImage" });

        /**
         * Calls UploadRepairOrderImage.
         * @function uploadRepairOrderImage
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IUploadRepairOrderImageArgs} request UploadRepairOrderImageArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#deleteRepairOrderImage}.
         * @memberof pbCsms.CsmsService
         * @typedef DeleteRepairOrderImageCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls DeleteRepairOrderImage.
         * @function deleteRepairOrderImage
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbCsms.CsmsService.DeleteRepairOrderImageCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.deleteRepairOrderImage = function deleteRepairOrderImage(request, callback) {
            return this.rpcCall(deleteRepairOrderImage, $root.pbcommon.IdArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "DeleteRepairOrderImage" });

        /**
         * Calls DeleteRepairOrderImage.
         * @function deleteRepairOrderImage
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#findRepairOrderImageList}.
         * @memberof pbCsms.CsmsService
         * @typedef FindRepairOrderImageListCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbCsms.FindRepairOrderImageListReply} [response] FindRepairOrderImageListReply
         */

        /**
         * Calls FindRepairOrderImageList.
         * @function findRepairOrderImageList
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IFindRepairOrderImageListArgs} request FindRepairOrderImageListArgs message or plain object
         * @param {pbCsms.CsmsService.FindRepairOrderImageListCallback} callback Node-style callback called with the error, if any, and FindRepairOrderImageListReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.findRepairOrderImageList = function findRepairOrderImageList(request, callback) {
            return this.rpcCall(findRepairOrderImageList, $root.pbCsms.FindRepairOrderImageListArgs, $root.pbCsms.FindRepairOrderImageListReply, request, callback);
        }, "name", { value: "FindRepairOrderImageList" });

        /**
         * Calls FindRepairOrderImageList.
         * @function findRepairOrderImageList
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IFindRepairOrderImageListArgs} request FindRepairOrderImageListArgs message or plain object
         * @returns {Promise<pbCsms.FindRepairOrderImageListReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbCsms.CsmsService#getStatistics}.
         * @memberof pbCsms.CsmsService
         * @typedef GetStatisticsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbCsms.GetStatisticsReply} [response] GetStatisticsReply
         */

        /**
         * Calls GetStatistics.
         * @function getStatistics
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IGetStatisticsArgs} request GetStatisticsArgs message or plain object
         * @param {pbCsms.CsmsService.GetStatisticsCallback} callback Node-style callback called with the error, if any, and GetStatisticsReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(CsmsService.prototype.getStatistics = function getStatistics(request, callback) {
            return this.rpcCall(getStatistics, $root.pbCsms.GetStatisticsArgs, $root.pbCsms.GetStatisticsReply, request, callback);
        }, "name", { value: "GetStatistics" });

        /**
         * Calls GetStatistics.
         * @function getStatistics
         * @memberof pbCsms.CsmsService
         * @instance
         * @param {pbCsms.IGetStatisticsArgs} request GetStatisticsArgs message or plain object
         * @returns {Promise<pbCsms.GetStatisticsReply>} Promise
         * @variation 2
         */

        return CsmsService;
    })();

    pbCsms.CreateCustomerArgs = (function() {

        /**
         * Properties of a CreateCustomerArgs.
         * @memberof pbCsms
         * @interface ICreateCustomerArgs
         * @property {string|null} [name] CreateCustomerArgs name
         * @property {string|null} [phone] CreateCustomerArgs phone
         * @property {string|null} [wechatOpenId] CreateCustomerArgs wechatOpenId
         * @property {string|null} [wechatNickname] CreateCustomerArgs wechatNickname
         * @property {string|null} [address] CreateCustomerArgs address
         * @property {number|null} [source] CreateCustomerArgs source
         * @property {number|null} [tag] CreateCustomerArgs tag
         * @property {string|null} [remark] CreateCustomerArgs remark
         * @property {number|Long|null} [userId] CreateCustomerArgs userId
         */

        /**
         * Constructs a new CreateCustomerArgs.
         * @memberof pbCsms
         * @classdesc Represents a CreateCustomerArgs.
         * @implements ICreateCustomerArgs
         * @constructor
         * @param {pbCsms.ICreateCustomerArgs=} [properties] Properties to set
         */
        function CreateCustomerArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CreateCustomerArgs name.
         * @member {string} name
         * @memberof pbCsms.CreateCustomerArgs
         * @instance
         */
        CreateCustomerArgs.prototype.name = "";

        /**
         * CreateCustomerArgs phone.
         * @member {string} phone
         * @memberof pbCsms.CreateCustomerArgs
         * @instance
         */
        CreateCustomerArgs.prototype.phone = "";

        /**
         * CreateCustomerArgs wechatOpenId.
         * @member {string} wechatOpenId
         * @memberof pbCsms.CreateCustomerArgs
         * @instance
         */
        CreateCustomerArgs.prototype.wechatOpenId = "";

        /**
         * CreateCustomerArgs wechatNickname.
         * @member {string} wechatNickname
         * @memberof pbCsms.CreateCustomerArgs
         * @instance
         */
        CreateCustomerArgs.prototype.wechatNickname = "";

        /**
         * CreateCustomerArgs address.
         * @member {string} address
         * @memberof pbCsms.CreateCustomerArgs
         * @instance
         */
        CreateCustomerArgs.prototype.address = "";

        /**
         * CreateCustomerArgs source.
         * @member {number} source
         * @memberof pbCsms.CreateCustomerArgs
         * @instance
         */
        CreateCustomerArgs.prototype.source = 0;

        /**
         * CreateCustomerArgs tag.
         * @member {number} tag
         * @memberof pbCsms.CreateCustomerArgs
         * @instance
         */
        CreateCustomerArgs.prototype.tag = 0;

        /**
         * CreateCustomerArgs remark.
         * @member {string} remark
         * @memberof pbCsms.CreateCustomerArgs
         * @instance
         */
        CreateCustomerArgs.prototype.remark = "";

        /**
         * CreateCustomerArgs userId.
         * @member {number|Long} userId
         * @memberof pbCsms.CreateCustomerArgs
         * @instance
         */
        CreateCustomerArgs.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new CreateCustomerArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.CreateCustomerArgs
         * @static
         * @param {pbCsms.ICreateCustomerArgs=} [properties] Properties to set
         * @returns {pbCsms.CreateCustomerArgs} CreateCustomerArgs instance
         */
        CreateCustomerArgs.create = function create(properties) {
            return new CreateCustomerArgs(properties);
        };

        /**
         * Encodes the specified CreateCustomerArgs message. Does not implicitly {@link pbCsms.CreateCustomerArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.CreateCustomerArgs
         * @static
         * @param {pbCsms.ICreateCustomerArgs} message CreateCustomerArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CreateCustomerArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
            if (message.phone != null && Object.hasOwnProperty.call(message, "phone"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.phone);
            if (message.wechatOpenId != null && Object.hasOwnProperty.call(message, "wechatOpenId"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.wechatOpenId);
            if (message.wechatNickname != null && Object.hasOwnProperty.call(message, "wechatNickname"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.wechatNickname);
            if (message.address != null && Object.hasOwnProperty.call(message, "address"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.address);
            if (message.source != null && Object.hasOwnProperty.call(message, "source"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.source);
            if (message.tag != null && Object.hasOwnProperty.call(message, "tag"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.tag);
            if (message.remark != null && Object.hasOwnProperty.call(message, "remark"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.remark);
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
                writer.uint32(/* id 9, wireType 0 =*/72).int64(message.userId);
            return writer;
        };

        /**
         * Encodes the specified CreateCustomerArgs message, length delimited. Does not implicitly {@link pbCsms.CreateCustomerArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.CreateCustomerArgs
         * @static
         * @param {pbCsms.ICreateCustomerArgs} message CreateCustomerArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CreateCustomerArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CreateCustomerArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.CreateCustomerArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.CreateCustomerArgs} CreateCustomerArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CreateCustomerArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.CreateCustomerArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.name = reader.string();
                        break;
                    }
                case 2: {
                        message.phone = reader.string();
                        break;
                    }
                case 3: {
                        message.wechatOpenId = reader.string();
                        break;
                    }
                case 4: {
                        message.wechatNickname = reader.string();
                        break;
                    }
                case 5: {
                        message.address = reader.string();
                        break;
                    }
                case 6: {
                        message.source = reader.int32();
                        break;
                    }
                case 7: {
                        message.tag = reader.int32();
                        break;
                    }
                case 8: {
                        message.remark = reader.string();
                        break;
                    }
                case 9: {
                        message.userId = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CreateCustomerArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.CreateCustomerArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.CreateCustomerArgs} CreateCustomerArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CreateCustomerArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CreateCustomerArgs message.
         * @function verify
         * @memberof pbCsms.CreateCustomerArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CreateCustomerArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.phone != null && message.hasOwnProperty("phone"))
                if (!$util.isString(message.phone))
                    return "phone: string expected";
            if (message.wechatOpenId != null && message.hasOwnProperty("wechatOpenId"))
                if (!$util.isString(message.wechatOpenId))
                    return "wechatOpenId: string expected";
            if (message.wechatNickname != null && message.hasOwnProperty("wechatNickname"))
                if (!$util.isString(message.wechatNickname))
                    return "wechatNickname: string expected";
            if (message.address != null && message.hasOwnProperty("address"))
                if (!$util.isString(message.address))
                    return "address: string expected";
            if (message.source != null && message.hasOwnProperty("source"))
                if (!$util.isInteger(message.source))
                    return "source: integer expected";
            if (message.tag != null && message.hasOwnProperty("tag"))
                if (!$util.isInteger(message.tag))
                    return "tag: integer expected";
            if (message.remark != null && message.hasOwnProperty("remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            return null;
        };

        /**
         * Creates a CreateCustomerArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.CreateCustomerArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.CreateCustomerArgs} CreateCustomerArgs
         */
        CreateCustomerArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.CreateCustomerArgs)
                return object;
            var message = new $root.pbCsms.CreateCustomerArgs();
            if (object.name != null)
                message.name = String(object.name);
            if (object.phone != null)
                message.phone = String(object.phone);
            if (object.wechatOpenId != null)
                message.wechatOpenId = String(object.wechatOpenId);
            if (object.wechatNickname != null)
                message.wechatNickname = String(object.wechatNickname);
            if (object.address != null)
                message.address = String(object.address);
            if (object.source != null)
                message.source = object.source | 0;
            if (object.tag != null)
                message.tag = object.tag | 0;
            if (object.remark != null)
                message.remark = String(object.remark);
            if (object.userId != null)
                if ($util.Long)
                    (message.userId = $util.Long.fromValue(object.userId)).unsigned = false;
                else if (typeof object.userId === "string")
                    message.userId = parseInt(object.userId, 10);
                else if (typeof object.userId === "number")
                    message.userId = object.userId;
                else if (typeof object.userId === "object")
                    message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a CreateCustomerArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.CreateCustomerArgs
         * @static
         * @param {pbCsms.CreateCustomerArgs} message CreateCustomerArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CreateCustomerArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.name = "";
                object.phone = "";
                object.wechatOpenId = "";
                object.wechatNickname = "";
                object.address = "";
                object.source = 0;
                object.tag = 0;
                object.remark = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.userId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.userId = options.longs === String ? "0" : 0;
            }
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.phone != null && message.hasOwnProperty("phone"))
                object.phone = message.phone;
            if (message.wechatOpenId != null && message.hasOwnProperty("wechatOpenId"))
                object.wechatOpenId = message.wechatOpenId;
            if (message.wechatNickname != null && message.hasOwnProperty("wechatNickname"))
                object.wechatNickname = message.wechatNickname;
            if (message.address != null && message.hasOwnProperty("address"))
                object.address = message.address;
            if (message.source != null && message.hasOwnProperty("source"))
                object.source = message.source;
            if (message.tag != null && message.hasOwnProperty("tag"))
                object.tag = message.tag;
            if (message.remark != null && message.hasOwnProperty("remark"))
                object.remark = message.remark;
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (typeof message.userId === "number")
                    object.userId = options.longs === String ? String(message.userId) : message.userId;
                else
                    object.userId = options.longs === String ? $util.Long.prototype.toString.call(message.userId) : options.longs === Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber() : message.userId;
            return object;
        };

        /**
         * Converts this CreateCustomerArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.CreateCustomerArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CreateCustomerArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CreateCustomerArgs
         * @function getTypeUrl
         * @memberof pbCsms.CreateCustomerArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CreateCustomerArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.CreateCustomerArgs";
        };

        return CreateCustomerArgs;
    })();

    pbCsms.UpdateCustomerArgs = (function() {

        /**
         * Properties of an UpdateCustomerArgs.
         * @memberof pbCsms
         * @interface IUpdateCustomerArgs
         * @property {number|Long|null} [id] UpdateCustomerArgs id
         * @property {string|null} [name] UpdateCustomerArgs name
         * @property {string|null} [phone] UpdateCustomerArgs phone
         * @property {string|null} [wechatOpenId] UpdateCustomerArgs wechatOpenId
         * @property {string|null} [wechatNickname] UpdateCustomerArgs wechatNickname
         * @property {string|null} [address] UpdateCustomerArgs address
         * @property {number|null} [source] UpdateCustomerArgs source
         * @property {number|null} [tag] UpdateCustomerArgs tag
         * @property {string|null} [remark] UpdateCustomerArgs remark
         */

        /**
         * Constructs a new UpdateCustomerArgs.
         * @memberof pbCsms
         * @classdesc Represents an UpdateCustomerArgs.
         * @implements IUpdateCustomerArgs
         * @constructor
         * @param {pbCsms.IUpdateCustomerArgs=} [properties] Properties to set
         */
        function UpdateCustomerArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UpdateCustomerArgs id.
         * @member {number|Long} id
         * @memberof pbCsms.UpdateCustomerArgs
         * @instance
         */
        UpdateCustomerArgs.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UpdateCustomerArgs name.
         * @member {string} name
         * @memberof pbCsms.UpdateCustomerArgs
         * @instance
         */
        UpdateCustomerArgs.prototype.name = "";

        /**
         * UpdateCustomerArgs phone.
         * @member {string} phone
         * @memberof pbCsms.UpdateCustomerArgs
         * @instance
         */
        UpdateCustomerArgs.prototype.phone = "";

        /**
         * UpdateCustomerArgs wechatOpenId.
         * @member {string} wechatOpenId
         * @memberof pbCsms.UpdateCustomerArgs
         * @instance
         */
        UpdateCustomerArgs.prototype.wechatOpenId = "";

        /**
         * UpdateCustomerArgs wechatNickname.
         * @member {string} wechatNickname
         * @memberof pbCsms.UpdateCustomerArgs
         * @instance
         */
        UpdateCustomerArgs.prototype.wechatNickname = "";

        /**
         * UpdateCustomerArgs address.
         * @member {string} address
         * @memberof pbCsms.UpdateCustomerArgs
         * @instance
         */
        UpdateCustomerArgs.prototype.address = "";

        /**
         * UpdateCustomerArgs source.
         * @member {number} source
         * @memberof pbCsms.UpdateCustomerArgs
         * @instance
         */
        UpdateCustomerArgs.prototype.source = 0;

        /**
         * UpdateCustomerArgs tag.
         * @member {number} tag
         * @memberof pbCsms.UpdateCustomerArgs
         * @instance
         */
        UpdateCustomerArgs.prototype.tag = 0;

        /**
         * UpdateCustomerArgs remark.
         * @member {string} remark
         * @memberof pbCsms.UpdateCustomerArgs
         * @instance
         */
        UpdateCustomerArgs.prototype.remark = "";

        /**
         * Creates a new UpdateCustomerArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.UpdateCustomerArgs
         * @static
         * @param {pbCsms.IUpdateCustomerArgs=} [properties] Properties to set
         * @returns {pbCsms.UpdateCustomerArgs} UpdateCustomerArgs instance
         */
        UpdateCustomerArgs.create = function create(properties) {
            return new UpdateCustomerArgs(properties);
        };

        /**
         * Encodes the specified UpdateCustomerArgs message. Does not implicitly {@link pbCsms.UpdateCustomerArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.UpdateCustomerArgs
         * @static
         * @param {pbCsms.IUpdateCustomerArgs} message UpdateCustomerArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateCustomerArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
            if (message.phone != null && Object.hasOwnProperty.call(message, "phone"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.phone);
            if (message.wechatOpenId != null && Object.hasOwnProperty.call(message, "wechatOpenId"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.wechatOpenId);
            if (message.wechatNickname != null && Object.hasOwnProperty.call(message, "wechatNickname"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.wechatNickname);
            if (message.address != null && Object.hasOwnProperty.call(message, "address"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.address);
            if (message.source != null && Object.hasOwnProperty.call(message, "source"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.source);
            if (message.tag != null && Object.hasOwnProperty.call(message, "tag"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.tag);
            if (message.remark != null && Object.hasOwnProperty.call(message, "remark"))
                writer.uint32(/* id 9, wireType 2 =*/74).string(message.remark);
            return writer;
        };

        /**
         * Encodes the specified UpdateCustomerArgs message, length delimited. Does not implicitly {@link pbCsms.UpdateCustomerArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.UpdateCustomerArgs
         * @static
         * @param {pbCsms.IUpdateCustomerArgs} message UpdateCustomerArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateCustomerArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UpdateCustomerArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.UpdateCustomerArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.UpdateCustomerArgs} UpdateCustomerArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateCustomerArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.UpdateCustomerArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.name = reader.string();
                        break;
                    }
                case 3: {
                        message.phone = reader.string();
                        break;
                    }
                case 4: {
                        message.wechatOpenId = reader.string();
                        break;
                    }
                case 5: {
                        message.wechatNickname = reader.string();
                        break;
                    }
                case 6: {
                        message.address = reader.string();
                        break;
                    }
                case 7: {
                        message.source = reader.int32();
                        break;
                    }
                case 8: {
                        message.tag = reader.int32();
                        break;
                    }
                case 9: {
                        message.remark = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UpdateCustomerArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.UpdateCustomerArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.UpdateCustomerArgs} UpdateCustomerArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateCustomerArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UpdateCustomerArgs message.
         * @function verify
         * @memberof pbCsms.UpdateCustomerArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UpdateCustomerArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.phone != null && message.hasOwnProperty("phone"))
                if (!$util.isString(message.phone))
                    return "phone: string expected";
            if (message.wechatOpenId != null && message.hasOwnProperty("wechatOpenId"))
                if (!$util.isString(message.wechatOpenId))
                    return "wechatOpenId: string expected";
            if (message.wechatNickname != null && message.hasOwnProperty("wechatNickname"))
                if (!$util.isString(message.wechatNickname))
                    return "wechatNickname: string expected";
            if (message.address != null && message.hasOwnProperty("address"))
                if (!$util.isString(message.address))
                    return "address: string expected";
            if (message.source != null && message.hasOwnProperty("source"))
                if (!$util.isInteger(message.source))
                    return "source: integer expected";
            if (message.tag != null && message.hasOwnProperty("tag"))
                if (!$util.isInteger(message.tag))
                    return "tag: integer expected";
            if (message.remark != null && message.hasOwnProperty("remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            return null;
        };

        /**
         * Creates an UpdateCustomerArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.UpdateCustomerArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.UpdateCustomerArgs} UpdateCustomerArgs
         */
        UpdateCustomerArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.UpdateCustomerArgs)
                return object;
            var message = new $root.pbCsms.UpdateCustomerArgs();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.name != null)
                message.name = String(object.name);
            if (object.phone != null)
                message.phone = String(object.phone);
            if (object.wechatOpenId != null)
                message.wechatOpenId = String(object.wechatOpenId);
            if (object.wechatNickname != null)
                message.wechatNickname = String(object.wechatNickname);
            if (object.address != null)
                message.address = String(object.address);
            if (object.source != null)
                message.source = object.source | 0;
            if (object.tag != null)
                message.tag = object.tag | 0;
            if (object.remark != null)
                message.remark = String(object.remark);
            return message;
        };

        /**
         * Creates a plain object from an UpdateCustomerArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.UpdateCustomerArgs
         * @static
         * @param {pbCsms.UpdateCustomerArgs} message UpdateCustomerArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UpdateCustomerArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.name = "";
                object.phone = "";
                object.wechatOpenId = "";
                object.wechatNickname = "";
                object.address = "";
                object.source = 0;
                object.tag = 0;
                object.remark = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.phone != null && message.hasOwnProperty("phone"))
                object.phone = message.phone;
            if (message.wechatOpenId != null && message.hasOwnProperty("wechatOpenId"))
                object.wechatOpenId = message.wechatOpenId;
            if (message.wechatNickname != null && message.hasOwnProperty("wechatNickname"))
                object.wechatNickname = message.wechatNickname;
            if (message.address != null && message.hasOwnProperty("address"))
                object.address = message.address;
            if (message.source != null && message.hasOwnProperty("source"))
                object.source = message.source;
            if (message.tag != null && message.hasOwnProperty("tag"))
                object.tag = message.tag;
            if (message.remark != null && message.hasOwnProperty("remark"))
                object.remark = message.remark;
            return object;
        };

        /**
         * Converts this UpdateCustomerArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.UpdateCustomerArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UpdateCustomerArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UpdateCustomerArgs
         * @function getTypeUrl
         * @memberof pbCsms.UpdateCustomerArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UpdateCustomerArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.UpdateCustomerArgs";
        };

        return UpdateCustomerArgs;
    })();

    pbCsms.FindCustomerListArgs = (function() {

        /**
         * Properties of a FindCustomerListArgs.
         * @memberof pbCsms
         * @interface IFindCustomerListArgs
         * @property {number|null} [page] FindCustomerListArgs page
         * @property {number|null} [pageSize] FindCustomerListArgs pageSize
         * @property {string|null} [keyword] FindCustomerListArgs keyword
         * @property {number|null} [tag] FindCustomerListArgs tag
         * @property {number|null} [source] FindCustomerListArgs source
         */

        /**
         * Constructs a new FindCustomerListArgs.
         * @memberof pbCsms
         * @classdesc Represents a FindCustomerListArgs.
         * @implements IFindCustomerListArgs
         * @constructor
         * @param {pbCsms.IFindCustomerListArgs=} [properties] Properties to set
         */
        function FindCustomerListArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindCustomerListArgs page.
         * @member {number} page
         * @memberof pbCsms.FindCustomerListArgs
         * @instance
         */
        FindCustomerListArgs.prototype.page = 0;

        /**
         * FindCustomerListArgs pageSize.
         * @member {number} pageSize
         * @memberof pbCsms.FindCustomerListArgs
         * @instance
         */
        FindCustomerListArgs.prototype.pageSize = 0;

        /**
         * FindCustomerListArgs keyword.
         * @member {string} keyword
         * @memberof pbCsms.FindCustomerListArgs
         * @instance
         */
        FindCustomerListArgs.prototype.keyword = "";

        /**
         * FindCustomerListArgs tag.
         * @member {number} tag
         * @memberof pbCsms.FindCustomerListArgs
         * @instance
         */
        FindCustomerListArgs.prototype.tag = 0;

        /**
         * FindCustomerListArgs source.
         * @member {number} source
         * @memberof pbCsms.FindCustomerListArgs
         * @instance
         */
        FindCustomerListArgs.prototype.source = 0;

        /**
         * Creates a new FindCustomerListArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindCustomerListArgs
         * @static
         * @param {pbCsms.IFindCustomerListArgs=} [properties] Properties to set
         * @returns {pbCsms.FindCustomerListArgs} FindCustomerListArgs instance
         */
        FindCustomerListArgs.create = function create(properties) {
            return new FindCustomerListArgs(properties);
        };

        /**
         * Encodes the specified FindCustomerListArgs message. Does not implicitly {@link pbCsms.FindCustomerListArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindCustomerListArgs
         * @static
         * @param {pbCsms.IFindCustomerListArgs} message FindCustomerListArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindCustomerListArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.page != null && Object.hasOwnProperty.call(message, "page"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.page);
            if (message.pageSize != null && Object.hasOwnProperty.call(message, "pageSize"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.pageSize);
            if (message.keyword != null && Object.hasOwnProperty.call(message, "keyword"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.keyword);
            if (message.tag != null && Object.hasOwnProperty.call(message, "tag"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.tag);
            if (message.source != null && Object.hasOwnProperty.call(message, "source"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.source);
            return writer;
        };

        /**
         * Encodes the specified FindCustomerListArgs message, length delimited. Does not implicitly {@link pbCsms.FindCustomerListArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindCustomerListArgs
         * @static
         * @param {pbCsms.IFindCustomerListArgs} message FindCustomerListArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindCustomerListArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindCustomerListArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindCustomerListArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindCustomerListArgs} FindCustomerListArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindCustomerListArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindCustomerListArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.page = reader.int32();
                        break;
                    }
                case 2: {
                        message.pageSize = reader.int32();
                        break;
                    }
                case 3: {
                        message.keyword = reader.string();
                        break;
                    }
                case 4: {
                        message.tag = reader.int32();
                        break;
                    }
                case 5: {
                        message.source = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindCustomerListArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindCustomerListArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindCustomerListArgs} FindCustomerListArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindCustomerListArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindCustomerListArgs message.
         * @function verify
         * @memberof pbCsms.FindCustomerListArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindCustomerListArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.page != null && message.hasOwnProperty("page"))
                if (!$util.isInteger(message.page))
                    return "page: integer expected";
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                if (!$util.isInteger(message.pageSize))
                    return "pageSize: integer expected";
            if (message.keyword != null && message.hasOwnProperty("keyword"))
                if (!$util.isString(message.keyword))
                    return "keyword: string expected";
            if (message.tag != null && message.hasOwnProperty("tag"))
                if (!$util.isInteger(message.tag))
                    return "tag: integer expected";
            if (message.source != null && message.hasOwnProperty("source"))
                if (!$util.isInteger(message.source))
                    return "source: integer expected";
            return null;
        };

        /**
         * Creates a FindCustomerListArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindCustomerListArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindCustomerListArgs} FindCustomerListArgs
         */
        FindCustomerListArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindCustomerListArgs)
                return object;
            var message = new $root.pbCsms.FindCustomerListArgs();
            if (object.page != null)
                message.page = object.page | 0;
            if (object.pageSize != null)
                message.pageSize = object.pageSize | 0;
            if (object.keyword != null)
                message.keyword = String(object.keyword);
            if (object.tag != null)
                message.tag = object.tag | 0;
            if (object.source != null)
                message.source = object.source | 0;
            return message;
        };

        /**
         * Creates a plain object from a FindCustomerListArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindCustomerListArgs
         * @static
         * @param {pbCsms.FindCustomerListArgs} message FindCustomerListArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindCustomerListArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.page = 0;
                object.pageSize = 0;
                object.keyword = "";
                object.tag = 0;
                object.source = 0;
            }
            if (message.page != null && message.hasOwnProperty("page"))
                object.page = message.page;
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                object.pageSize = message.pageSize;
            if (message.keyword != null && message.hasOwnProperty("keyword"))
                object.keyword = message.keyword;
            if (message.tag != null && message.hasOwnProperty("tag"))
                object.tag = message.tag;
            if (message.source != null && message.hasOwnProperty("source"))
                object.source = message.source;
            return object;
        };

        /**
         * Converts this FindCustomerListArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.FindCustomerListArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindCustomerListArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindCustomerListArgs
         * @function getTypeUrl
         * @memberof pbCsms.FindCustomerListArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindCustomerListArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindCustomerListArgs";
        };

        return FindCustomerListArgs;
    })();

    pbCsms.FindCustomerReply = (function() {

        /**
         * Properties of a FindCustomerReply.
         * @memberof pbCsms
         * @interface IFindCustomerReply
         * @property {pbcommon.EnumCode|null} [code] FindCustomerReply code
         * @property {string|null} [msg] FindCustomerReply msg
         * @property {Array.<pbCsms.ICustomer>|null} [data] FindCustomerReply data
         * @property {number|null} [total] FindCustomerReply total
         */

        /**
         * Constructs a new FindCustomerReply.
         * @memberof pbCsms
         * @classdesc Represents a FindCustomerReply.
         * @implements IFindCustomerReply
         * @constructor
         * @param {pbCsms.IFindCustomerReply=} [properties] Properties to set
         */
        function FindCustomerReply(properties) {
            this.data = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindCustomerReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbCsms.FindCustomerReply
         * @instance
         */
        FindCustomerReply.prototype.code = 0;

        /**
         * FindCustomerReply msg.
         * @member {string} msg
         * @memberof pbCsms.FindCustomerReply
         * @instance
         */
        FindCustomerReply.prototype.msg = "";

        /**
         * FindCustomerReply data.
         * @member {Array.<pbCsms.ICustomer>} data
         * @memberof pbCsms.FindCustomerReply
         * @instance
         */
        FindCustomerReply.prototype.data = $util.emptyArray;

        /**
         * FindCustomerReply total.
         * @member {number} total
         * @memberof pbCsms.FindCustomerReply
         * @instance
         */
        FindCustomerReply.prototype.total = 0;

        /**
         * Creates a new FindCustomerReply instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindCustomerReply
         * @static
         * @param {pbCsms.IFindCustomerReply=} [properties] Properties to set
         * @returns {pbCsms.FindCustomerReply} FindCustomerReply instance
         */
        FindCustomerReply.create = function create(properties) {
            return new FindCustomerReply(properties);
        };

        /**
         * Encodes the specified FindCustomerReply message. Does not implicitly {@link pbCsms.FindCustomerReply.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindCustomerReply
         * @static
         * @param {pbCsms.IFindCustomerReply} message FindCustomerReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindCustomerReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && message.data.length)
                for (var i = 0; i < message.data.length; ++i)
                    $root.pbCsms.Customer.encode(message.data[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.total != null && Object.hasOwnProperty.call(message, "total"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.total);
            return writer;
        };

        /**
         * Encodes the specified FindCustomerReply message, length delimited. Does not implicitly {@link pbCsms.FindCustomerReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindCustomerReply
         * @static
         * @param {pbCsms.IFindCustomerReply} message FindCustomerReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindCustomerReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindCustomerReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindCustomerReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindCustomerReply} FindCustomerReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindCustomerReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindCustomerReply();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.msg = reader.string();
                        break;
                    }
                case 3: {
                        if (!(message.data && message.data.length))
                            message.data = [];
                        message.data.push($root.pbCsms.Customer.decode(reader, reader.uint32()));
                        break;
                    }
                case 4: {
                        message.total = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindCustomerReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindCustomerReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindCustomerReply} FindCustomerReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindCustomerReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindCustomerReply message.
         * @function verify
         * @memberof pbCsms.FindCustomerReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindCustomerReply.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.code != null && message.hasOwnProperty("code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 200:
                case 403:
                case 500:
                case 501:
                case 502:
                case 503:
                case 504:
                case 505:
                case 511:
                case 1001:
                case 1002:
                case 1003:
                case 1004:
                case 2002:
                case 2003:
                case 2004:
                case 2005:
                case 2006:
                case 2007:
                case 2008:
                case 2009:
                case 2010:
                case 2011:
                case 2012:
                case 2013:
                case 2014:
                case 2015:
                case 3001:
                case 3002:
                case 3003:
                case 5001:
                case 5002:
                case 10001:
                case 10002:
                case 20001:
                case 20002:
                case 20003:
                    break;
                }
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.data != null && message.hasOwnProperty("data")) {
                if (!Array.isArray(message.data))
                    return "data: array expected";
                for (var i = 0; i < message.data.length; ++i) {
                    var error = $root.pbCsms.Customer.verify(message.data[i]);
                    if (error)
                        return "data." + error;
                }
            }
            if (message.total != null && message.hasOwnProperty("total"))
                if (!$util.isInteger(message.total))
                    return "total: integer expected";
            return null;
        };

        /**
         * Creates a FindCustomerReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindCustomerReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindCustomerReply} FindCustomerReply
         */
        FindCustomerReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindCustomerReply)
                return object;
            var message = new $root.pbCsms.FindCustomerReply();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "None":
            case 0:
                message.code = 0;
                break;
            case "Success":
            case 200:
                message.code = 200;
                break;
            case "Forbidden":
            case 403:
                message.code = 403;
                break;
            case "Fail":
            case 500:
                message.code = 500;
                break;
            case "Unknown":
            case 501:
                message.code = 501;
                break;
            case "Internal":
            case 502:
                message.code = 502;
                break;
            case "Invalid":
            case 503:
                message.code = 503;
                break;
            case "InvalidParam":
            case 504:
                message.code = 504;
                break;
            case "ParamError":
            case 505:
                message.code = 505;
                break;
            case "TooManyRequests":
            case 511:
                message.code = 511;
                break;
            case "FindError":
            case 1001:
                message.code = 1001;
                break;
            case "CreateError":
            case 1002:
                message.code = 1002;
                break;
            case "DeleteError":
            case 1003:
                message.code = 1003;
                break;
            case "UpdateError":
            case 1004:
                message.code = 1004;
                break;
            case "InvalidToken":
            case 2002:
                message.code = 2002;
                break;
            case "InvalidSign":
            case 2003:
                message.code = 2003;
                break;
            case "NotLogin":
            case 2004:
                message.code = 2004;
                break;
            case "LoginTimeout":
            case 2005:
                message.code = 2005;
                break;
            case "LoginError":
            case 2006:
                message.code = 2006;
                break;
            case "LoginForbidden":
            case 2007:
                message.code = 2007;
                break;
            case "LoginExpired":
            case 2008:
                message.code = 2008;
                break;
            case "LoginInvalid":
            case 2009:
                message.code = 2009;
                break;
            case "LoginInvalidPassword":
            case 2010:
                message.code = 2010;
                break;
            case "LoginInvalidUsername":
            case 2011:
                message.code = 2011;
                break;
            case "LoginInvalidEmail":
            case 2012:
                message.code = 2012;
                break;
            case "LoginInvalidPhone":
            case 2013:
                message.code = 2013;
                break;
            case "LoginInvalidUsernameOrEmail":
            case 2014:
                message.code = 2014;
                break;
            case "LoginSocketRepeat":
            case 2015:
                message.code = 2015;
                break;
            case "RoleIsNotExist":
            case 3001:
                message.code = 3001;
                break;
            case "UserIsExist":
            case 3002:
                message.code = 3002;
                break;
            case "UserIsBan":
            case 3003:
                message.code = 3003;
                break;
            case "TalkIsBan":
            case 5001:
                message.code = 5001;
                break;
            case "EnterRoomErr":
            case 5002:
                message.code = 5002;
                break;
            case "HalaChatNeedBuy":
            case 10001:
                message.code = 10001;
                break;
            case "HalaPriceOutRange":
            case 10002:
                message.code = 10002;
                break;
            case "GamePhaseNotMatch":
            case 20001:
                message.code = 20001;
                break;
            case "GameNotStarted":
            case 20002:
                message.code = 20002;
                break;
            case "InsufficientBalance":
            case 20003:
                message.code = 20003;
                break;
            }
            if (object.msg != null)
                message.msg = String(object.msg);
            if (object.data) {
                if (!Array.isArray(object.data))
                    throw TypeError(".pbCsms.FindCustomerReply.data: array expected");
                message.data = [];
                for (var i = 0; i < object.data.length; ++i) {
                    if (typeof object.data[i] !== "object")
                        throw TypeError(".pbCsms.FindCustomerReply.data: object expected");
                    message.data[i] = $root.pbCsms.Customer.fromObject(object.data[i]);
                }
            }
            if (object.total != null)
                message.total = object.total | 0;
            return message;
        };

        /**
         * Creates a plain object from a FindCustomerReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindCustomerReply
         * @static
         * @param {pbCsms.FindCustomerReply} message FindCustomerReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindCustomerReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.data = [];
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
                object.total = 0;
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.data && message.data.length) {
                object.data = [];
                for (var j = 0; j < message.data.length; ++j)
                    object.data[j] = $root.pbCsms.Customer.toObject(message.data[j], options);
            }
            if (message.total != null && message.hasOwnProperty("total"))
                object.total = message.total;
            return object;
        };

        /**
         * Converts this FindCustomerReply to JSON.
         * @function toJSON
         * @memberof pbCsms.FindCustomerReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindCustomerReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindCustomerReply
         * @function getTypeUrl
         * @memberof pbCsms.FindCustomerReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindCustomerReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindCustomerReply";
        };

        return FindCustomerReply;
    })();

    pbCsms.FindCustomerByIdReply = (function() {

        /**
         * Properties of a FindCustomerByIdReply.
         * @memberof pbCsms
         * @interface IFindCustomerByIdReply
         * @property {pbcommon.EnumCode|null} [code] FindCustomerByIdReply code
         * @property {string|null} [msg] FindCustomerByIdReply msg
         * @property {pbCsms.ICustomer|null} [data] FindCustomerByIdReply data
         */

        /**
         * Constructs a new FindCustomerByIdReply.
         * @memberof pbCsms
         * @classdesc Represents a FindCustomerByIdReply.
         * @implements IFindCustomerByIdReply
         * @constructor
         * @param {pbCsms.IFindCustomerByIdReply=} [properties] Properties to set
         */
        function FindCustomerByIdReply(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindCustomerByIdReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbCsms.FindCustomerByIdReply
         * @instance
         */
        FindCustomerByIdReply.prototype.code = 0;

        /**
         * FindCustomerByIdReply msg.
         * @member {string} msg
         * @memberof pbCsms.FindCustomerByIdReply
         * @instance
         */
        FindCustomerByIdReply.prototype.msg = "";

        /**
         * FindCustomerByIdReply data.
         * @member {pbCsms.ICustomer|null|undefined} data
         * @memberof pbCsms.FindCustomerByIdReply
         * @instance
         */
        FindCustomerByIdReply.prototype.data = null;

        /**
         * Creates a new FindCustomerByIdReply instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindCustomerByIdReply
         * @static
         * @param {pbCsms.IFindCustomerByIdReply=} [properties] Properties to set
         * @returns {pbCsms.FindCustomerByIdReply} FindCustomerByIdReply instance
         */
        FindCustomerByIdReply.create = function create(properties) {
            return new FindCustomerByIdReply(properties);
        };

        /**
         * Encodes the specified FindCustomerByIdReply message. Does not implicitly {@link pbCsms.FindCustomerByIdReply.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindCustomerByIdReply
         * @static
         * @param {pbCsms.IFindCustomerByIdReply} message FindCustomerByIdReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindCustomerByIdReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                $root.pbCsms.Customer.encode(message.data, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified FindCustomerByIdReply message, length delimited. Does not implicitly {@link pbCsms.FindCustomerByIdReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindCustomerByIdReply
         * @static
         * @param {pbCsms.IFindCustomerByIdReply} message FindCustomerByIdReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindCustomerByIdReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindCustomerByIdReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindCustomerByIdReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindCustomerByIdReply} FindCustomerByIdReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindCustomerByIdReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindCustomerByIdReply();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.msg = reader.string();
                        break;
                    }
                case 3: {
                        message.data = $root.pbCsms.Customer.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindCustomerByIdReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindCustomerByIdReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindCustomerByIdReply} FindCustomerByIdReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindCustomerByIdReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindCustomerByIdReply message.
         * @function verify
         * @memberof pbCsms.FindCustomerByIdReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindCustomerByIdReply.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.code != null && message.hasOwnProperty("code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 200:
                case 403:
                case 500:
                case 501:
                case 502:
                case 503:
                case 504:
                case 505:
                case 511:
                case 1001:
                case 1002:
                case 1003:
                case 1004:
                case 2002:
                case 2003:
                case 2004:
                case 2005:
                case 2006:
                case 2007:
                case 2008:
                case 2009:
                case 2010:
                case 2011:
                case 2012:
                case 2013:
                case 2014:
                case 2015:
                case 3001:
                case 3002:
                case 3003:
                case 5001:
                case 5002:
                case 10001:
                case 10002:
                case 20001:
                case 20002:
                case 20003:
                    break;
                }
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.data != null && message.hasOwnProperty("data")) {
                var error = $root.pbCsms.Customer.verify(message.data);
                if (error)
                    return "data." + error;
            }
            return null;
        };

        /**
         * Creates a FindCustomerByIdReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindCustomerByIdReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindCustomerByIdReply} FindCustomerByIdReply
         */
        FindCustomerByIdReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindCustomerByIdReply)
                return object;
            var message = new $root.pbCsms.FindCustomerByIdReply();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "None":
            case 0:
                message.code = 0;
                break;
            case "Success":
            case 200:
                message.code = 200;
                break;
            case "Forbidden":
            case 403:
                message.code = 403;
                break;
            case "Fail":
            case 500:
                message.code = 500;
                break;
            case "Unknown":
            case 501:
                message.code = 501;
                break;
            case "Internal":
            case 502:
                message.code = 502;
                break;
            case "Invalid":
            case 503:
                message.code = 503;
                break;
            case "InvalidParam":
            case 504:
                message.code = 504;
                break;
            case "ParamError":
            case 505:
                message.code = 505;
                break;
            case "TooManyRequests":
            case 511:
                message.code = 511;
                break;
            case "FindError":
            case 1001:
                message.code = 1001;
                break;
            case "CreateError":
            case 1002:
                message.code = 1002;
                break;
            case "DeleteError":
            case 1003:
                message.code = 1003;
                break;
            case "UpdateError":
            case 1004:
                message.code = 1004;
                break;
            case "InvalidToken":
            case 2002:
                message.code = 2002;
                break;
            case "InvalidSign":
            case 2003:
                message.code = 2003;
                break;
            case "NotLogin":
            case 2004:
                message.code = 2004;
                break;
            case "LoginTimeout":
            case 2005:
                message.code = 2005;
                break;
            case "LoginError":
            case 2006:
                message.code = 2006;
                break;
            case "LoginForbidden":
            case 2007:
                message.code = 2007;
                break;
            case "LoginExpired":
            case 2008:
                message.code = 2008;
                break;
            case "LoginInvalid":
            case 2009:
                message.code = 2009;
                break;
            case "LoginInvalidPassword":
            case 2010:
                message.code = 2010;
                break;
            case "LoginInvalidUsername":
            case 2011:
                message.code = 2011;
                break;
            case "LoginInvalidEmail":
            case 2012:
                message.code = 2012;
                break;
            case "LoginInvalidPhone":
            case 2013:
                message.code = 2013;
                break;
            case "LoginInvalidUsernameOrEmail":
            case 2014:
                message.code = 2014;
                break;
            case "LoginSocketRepeat":
            case 2015:
                message.code = 2015;
                break;
            case "RoleIsNotExist":
            case 3001:
                message.code = 3001;
                break;
            case "UserIsExist":
            case 3002:
                message.code = 3002;
                break;
            case "UserIsBan":
            case 3003:
                message.code = 3003;
                break;
            case "TalkIsBan":
            case 5001:
                message.code = 5001;
                break;
            case "EnterRoomErr":
            case 5002:
                message.code = 5002;
                break;
            case "HalaChatNeedBuy":
            case 10001:
                message.code = 10001;
                break;
            case "HalaPriceOutRange":
            case 10002:
                message.code = 10002;
                break;
            case "GamePhaseNotMatch":
            case 20001:
                message.code = 20001;
                break;
            case "GameNotStarted":
            case 20002:
                message.code = 20002;
                break;
            case "InsufficientBalance":
            case 20003:
                message.code = 20003;
                break;
            }
            if (object.msg != null)
                message.msg = String(object.msg);
            if (object.data != null) {
                if (typeof object.data !== "object")
                    throw TypeError(".pbCsms.FindCustomerByIdReply.data: object expected");
                message.data = $root.pbCsms.Customer.fromObject(object.data);
            }
            return message;
        };

        /**
         * Creates a plain object from a FindCustomerByIdReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindCustomerByIdReply
         * @static
         * @param {pbCsms.FindCustomerByIdReply} message FindCustomerByIdReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindCustomerByIdReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
                object.data = null;
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.data != null && message.hasOwnProperty("data"))
                object.data = $root.pbCsms.Customer.toObject(message.data, options);
            return object;
        };

        /**
         * Converts this FindCustomerByIdReply to JSON.
         * @function toJSON
         * @memberof pbCsms.FindCustomerByIdReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindCustomerByIdReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindCustomerByIdReply
         * @function getTypeUrl
         * @memberof pbCsms.FindCustomerByIdReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindCustomerByIdReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindCustomerByIdReply";
        };

        return FindCustomerByIdReply;
    })();

    pbCsms.CreateRepairOrderArgs = (function() {

        /**
         * Properties of a CreateRepairOrderArgs.
         * @memberof pbCsms
         * @interface ICreateRepairOrderArgs
         * @property {string|null} [deviceName] CreateRepairOrderArgs deviceName
         * @property {string|null} [deviceCode] CreateRepairOrderArgs deviceCode
         * @property {string|null} [location] CreateRepairOrderArgs location
         * @property {string|null} [reporter] CreateRepairOrderArgs reporter
         * @property {string|null} [reporterPhone] CreateRepairOrderArgs reporterPhone
         * @property {string|null} [problem] CreateRepairOrderArgs problem
         * @property {string|null} [images] CreateRepairOrderArgs images
         * @property {number|null} [urgency] CreateRepairOrderArgs urgency
         * @property {number|Long|null} [customerId] CreateRepairOrderArgs customerId
         * @property {string|null} [customerName] CreateRepairOrderArgs customerName
         * @property {string|null} [customerPhone] CreateRepairOrderArgs customerPhone
         * @property {Array.<pbCsms.IRepairOrderItem>|null} [items] CreateRepairOrderArgs items
         * @property {string|null} [operator] CreateRepairOrderArgs operator
         */

        /**
         * Constructs a new CreateRepairOrderArgs.
         * @memberof pbCsms
         * @classdesc Represents a CreateRepairOrderArgs.
         * @implements ICreateRepairOrderArgs
         * @constructor
         * @param {pbCsms.ICreateRepairOrderArgs=} [properties] Properties to set
         */
        function CreateRepairOrderArgs(properties) {
            this.items = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CreateRepairOrderArgs deviceName.
         * @member {string} deviceName
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         */
        CreateRepairOrderArgs.prototype.deviceName = "";

        /**
         * CreateRepairOrderArgs deviceCode.
         * @member {string} deviceCode
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         */
        CreateRepairOrderArgs.prototype.deviceCode = "";

        /**
         * CreateRepairOrderArgs location.
         * @member {string} location
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         */
        CreateRepairOrderArgs.prototype.location = "";

        /**
         * CreateRepairOrderArgs reporter.
         * @member {string} reporter
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         */
        CreateRepairOrderArgs.prototype.reporter = "";

        /**
         * CreateRepairOrderArgs reporterPhone.
         * @member {string} reporterPhone
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         */
        CreateRepairOrderArgs.prototype.reporterPhone = "";

        /**
         * CreateRepairOrderArgs problem.
         * @member {string} problem
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         */
        CreateRepairOrderArgs.prototype.problem = "";

        /**
         * CreateRepairOrderArgs images.
         * @member {string} images
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         */
        CreateRepairOrderArgs.prototype.images = "";

        /**
         * CreateRepairOrderArgs urgency.
         * @member {number} urgency
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         */
        CreateRepairOrderArgs.prototype.urgency = 0;

        /**
         * CreateRepairOrderArgs customerId.
         * @member {number|Long} customerId
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         */
        CreateRepairOrderArgs.prototype.customerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * CreateRepairOrderArgs customerName.
         * @member {string} customerName
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         */
        CreateRepairOrderArgs.prototype.customerName = "";

        /**
         * CreateRepairOrderArgs customerPhone.
         * @member {string} customerPhone
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         */
        CreateRepairOrderArgs.prototype.customerPhone = "";

        /**
         * CreateRepairOrderArgs items.
         * @member {Array.<pbCsms.IRepairOrderItem>} items
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         */
        CreateRepairOrderArgs.prototype.items = $util.emptyArray;

        /**
         * CreateRepairOrderArgs operator.
         * @member {string} operator
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         */
        CreateRepairOrderArgs.prototype.operator = "";

        /**
         * Creates a new CreateRepairOrderArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.CreateRepairOrderArgs
         * @static
         * @param {pbCsms.ICreateRepairOrderArgs=} [properties] Properties to set
         * @returns {pbCsms.CreateRepairOrderArgs} CreateRepairOrderArgs instance
         */
        CreateRepairOrderArgs.create = function create(properties) {
            return new CreateRepairOrderArgs(properties);
        };

        /**
         * Encodes the specified CreateRepairOrderArgs message. Does not implicitly {@link pbCsms.CreateRepairOrderArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.CreateRepairOrderArgs
         * @static
         * @param {pbCsms.ICreateRepairOrderArgs} message CreateRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CreateRepairOrderArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.deviceName != null && Object.hasOwnProperty.call(message, "deviceName"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.deviceName);
            if (message.deviceCode != null && Object.hasOwnProperty.call(message, "deviceCode"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.deviceCode);
            if (message.location != null && Object.hasOwnProperty.call(message, "location"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.location);
            if (message.reporter != null && Object.hasOwnProperty.call(message, "reporter"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.reporter);
            if (message.reporterPhone != null && Object.hasOwnProperty.call(message, "reporterPhone"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.reporterPhone);
            if (message.problem != null && Object.hasOwnProperty.call(message, "problem"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.problem);
            if (message.images != null && Object.hasOwnProperty.call(message, "images"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.images);
            if (message.urgency != null && Object.hasOwnProperty.call(message, "urgency"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.urgency);
            if (message.customerId != null && Object.hasOwnProperty.call(message, "customerId"))
                writer.uint32(/* id 9, wireType 0 =*/72).int64(message.customerId);
            if (message.customerName != null && Object.hasOwnProperty.call(message, "customerName"))
                writer.uint32(/* id 10, wireType 2 =*/82).string(message.customerName);
            if (message.customerPhone != null && Object.hasOwnProperty.call(message, "customerPhone"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.customerPhone);
            if (message.items != null && message.items.length)
                for (var i = 0; i < message.items.length; ++i)
                    $root.pbCsms.RepairOrderItem.encode(message.items[i], writer.uint32(/* id 20, wireType 2 =*/162).fork()).ldelim();
            if (message.operator != null && Object.hasOwnProperty.call(message, "operator"))
                writer.uint32(/* id 21, wireType 2 =*/170).string(message.operator);
            return writer;
        };

        /**
         * Encodes the specified CreateRepairOrderArgs message, length delimited. Does not implicitly {@link pbCsms.CreateRepairOrderArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.CreateRepairOrderArgs
         * @static
         * @param {pbCsms.ICreateRepairOrderArgs} message CreateRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CreateRepairOrderArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CreateRepairOrderArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.CreateRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.CreateRepairOrderArgs} CreateRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CreateRepairOrderArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.CreateRepairOrderArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.deviceName = reader.string();
                        break;
                    }
                case 2: {
                        message.deviceCode = reader.string();
                        break;
                    }
                case 3: {
                        message.location = reader.string();
                        break;
                    }
                case 4: {
                        message.reporter = reader.string();
                        break;
                    }
                case 5: {
                        message.reporterPhone = reader.string();
                        break;
                    }
                case 6: {
                        message.problem = reader.string();
                        break;
                    }
                case 7: {
                        message.images = reader.string();
                        break;
                    }
                case 8: {
                        message.urgency = reader.int32();
                        break;
                    }
                case 9: {
                        message.customerId = reader.int64();
                        break;
                    }
                case 10: {
                        message.customerName = reader.string();
                        break;
                    }
                case 11: {
                        message.customerPhone = reader.string();
                        break;
                    }
                case 20: {
                        if (!(message.items && message.items.length))
                            message.items = [];
                        message.items.push($root.pbCsms.RepairOrderItem.decode(reader, reader.uint32()));
                        break;
                    }
                case 21: {
                        message.operator = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CreateRepairOrderArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.CreateRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.CreateRepairOrderArgs} CreateRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CreateRepairOrderArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CreateRepairOrderArgs message.
         * @function verify
         * @memberof pbCsms.CreateRepairOrderArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CreateRepairOrderArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.deviceName != null && message.hasOwnProperty("deviceName"))
                if (!$util.isString(message.deviceName))
                    return "deviceName: string expected";
            if (message.deviceCode != null && message.hasOwnProperty("deviceCode"))
                if (!$util.isString(message.deviceCode))
                    return "deviceCode: string expected";
            if (message.location != null && message.hasOwnProperty("location"))
                if (!$util.isString(message.location))
                    return "location: string expected";
            if (message.reporter != null && message.hasOwnProperty("reporter"))
                if (!$util.isString(message.reporter))
                    return "reporter: string expected";
            if (message.reporterPhone != null && message.hasOwnProperty("reporterPhone"))
                if (!$util.isString(message.reporterPhone))
                    return "reporterPhone: string expected";
            if (message.problem != null && message.hasOwnProperty("problem"))
                if (!$util.isString(message.problem))
                    return "problem: string expected";
            if (message.images != null && message.hasOwnProperty("images"))
                if (!$util.isString(message.images))
                    return "images: string expected";
            if (message.urgency != null && message.hasOwnProperty("urgency"))
                if (!$util.isInteger(message.urgency))
                    return "urgency: integer expected";
            if (message.customerId != null && message.hasOwnProperty("customerId"))
                if (!$util.isInteger(message.customerId) && !(message.customerId && $util.isInteger(message.customerId.low) && $util.isInteger(message.customerId.high)))
                    return "customerId: integer|Long expected";
            if (message.customerName != null && message.hasOwnProperty("customerName"))
                if (!$util.isString(message.customerName))
                    return "customerName: string expected";
            if (message.customerPhone != null && message.hasOwnProperty("customerPhone"))
                if (!$util.isString(message.customerPhone))
                    return "customerPhone: string expected";
            if (message.items != null && message.hasOwnProperty("items")) {
                if (!Array.isArray(message.items))
                    return "items: array expected";
                for (var i = 0; i < message.items.length; ++i) {
                    var error = $root.pbCsms.RepairOrderItem.verify(message.items[i]);
                    if (error)
                        return "items." + error;
                }
            }
            if (message.operator != null && message.hasOwnProperty("operator"))
                if (!$util.isString(message.operator))
                    return "operator: string expected";
            return null;
        };

        /**
         * Creates a CreateRepairOrderArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.CreateRepairOrderArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.CreateRepairOrderArgs} CreateRepairOrderArgs
         */
        CreateRepairOrderArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.CreateRepairOrderArgs)
                return object;
            var message = new $root.pbCsms.CreateRepairOrderArgs();
            if (object.deviceName != null)
                message.deviceName = String(object.deviceName);
            if (object.deviceCode != null)
                message.deviceCode = String(object.deviceCode);
            if (object.location != null)
                message.location = String(object.location);
            if (object.reporter != null)
                message.reporter = String(object.reporter);
            if (object.reporterPhone != null)
                message.reporterPhone = String(object.reporterPhone);
            if (object.problem != null)
                message.problem = String(object.problem);
            if (object.images != null)
                message.images = String(object.images);
            if (object.urgency != null)
                message.urgency = object.urgency | 0;
            if (object.customerId != null)
                if ($util.Long)
                    (message.customerId = $util.Long.fromValue(object.customerId)).unsigned = false;
                else if (typeof object.customerId === "string")
                    message.customerId = parseInt(object.customerId, 10);
                else if (typeof object.customerId === "number")
                    message.customerId = object.customerId;
                else if (typeof object.customerId === "object")
                    message.customerId = new $util.LongBits(object.customerId.low >>> 0, object.customerId.high >>> 0).toNumber();
            if (object.customerName != null)
                message.customerName = String(object.customerName);
            if (object.customerPhone != null)
                message.customerPhone = String(object.customerPhone);
            if (object.items) {
                if (!Array.isArray(object.items))
                    throw TypeError(".pbCsms.CreateRepairOrderArgs.items: array expected");
                message.items = [];
                for (var i = 0; i < object.items.length; ++i) {
                    if (typeof object.items[i] !== "object")
                        throw TypeError(".pbCsms.CreateRepairOrderArgs.items: object expected");
                    message.items[i] = $root.pbCsms.RepairOrderItem.fromObject(object.items[i]);
                }
            }
            if (object.operator != null)
                message.operator = String(object.operator);
            return message;
        };

        /**
         * Creates a plain object from a CreateRepairOrderArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.CreateRepairOrderArgs
         * @static
         * @param {pbCsms.CreateRepairOrderArgs} message CreateRepairOrderArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CreateRepairOrderArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.items = [];
            if (options.defaults) {
                object.deviceName = "";
                object.deviceCode = "";
                object.location = "";
                object.reporter = "";
                object.reporterPhone = "";
                object.problem = "";
                object.images = "";
                object.urgency = 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.customerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.customerId = options.longs === String ? "0" : 0;
                object.customerName = "";
                object.customerPhone = "";
                object.operator = "";
            }
            if (message.deviceName != null && message.hasOwnProperty("deviceName"))
                object.deviceName = message.deviceName;
            if (message.deviceCode != null && message.hasOwnProperty("deviceCode"))
                object.deviceCode = message.deviceCode;
            if (message.location != null && message.hasOwnProperty("location"))
                object.location = message.location;
            if (message.reporter != null && message.hasOwnProperty("reporter"))
                object.reporter = message.reporter;
            if (message.reporterPhone != null && message.hasOwnProperty("reporterPhone"))
                object.reporterPhone = message.reporterPhone;
            if (message.problem != null && message.hasOwnProperty("problem"))
                object.problem = message.problem;
            if (message.images != null && message.hasOwnProperty("images"))
                object.images = message.images;
            if (message.urgency != null && message.hasOwnProperty("urgency"))
                object.urgency = message.urgency;
            if (message.customerId != null && message.hasOwnProperty("customerId"))
                if (typeof message.customerId === "number")
                    object.customerId = options.longs === String ? String(message.customerId) : message.customerId;
                else
                    object.customerId = options.longs === String ? $util.Long.prototype.toString.call(message.customerId) : options.longs === Number ? new $util.LongBits(message.customerId.low >>> 0, message.customerId.high >>> 0).toNumber() : message.customerId;
            if (message.customerName != null && message.hasOwnProperty("customerName"))
                object.customerName = message.customerName;
            if (message.customerPhone != null && message.hasOwnProperty("customerPhone"))
                object.customerPhone = message.customerPhone;
            if (message.items && message.items.length) {
                object.items = [];
                for (var j = 0; j < message.items.length; ++j)
                    object.items[j] = $root.pbCsms.RepairOrderItem.toObject(message.items[j], options);
            }
            if (message.operator != null && message.hasOwnProperty("operator"))
                object.operator = message.operator;
            return object;
        };

        /**
         * Converts this CreateRepairOrderArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.CreateRepairOrderArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CreateRepairOrderArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CreateRepairOrderArgs
         * @function getTypeUrl
         * @memberof pbCsms.CreateRepairOrderArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CreateRepairOrderArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.CreateRepairOrderArgs";
        };

        return CreateRepairOrderArgs;
    })();

    pbCsms.FindRepairOrderArgs = (function() {

        /**
         * Properties of a FindRepairOrderArgs.
         * @memberof pbCsms
         * @interface IFindRepairOrderArgs
         * @property {number|null} [page] FindRepairOrderArgs page
         * @property {number|null} [pageSize] FindRepairOrderArgs pageSize
         * @property {string|null} [keyword] FindRepairOrderArgs keyword
         * @property {number|null} [status] FindRepairOrderArgs status
         * @property {number|null} [urgency] FindRepairOrderArgs urgency
         * @property {string|null} [technician] FindRepairOrderArgs technician
         * @property {number|Long|null} [customerId] FindRepairOrderArgs customerId
         */

        /**
         * Constructs a new FindRepairOrderArgs.
         * @memberof pbCsms
         * @classdesc Represents a FindRepairOrderArgs.
         * @implements IFindRepairOrderArgs
         * @constructor
         * @param {pbCsms.IFindRepairOrderArgs=} [properties] Properties to set
         */
        function FindRepairOrderArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindRepairOrderArgs page.
         * @member {number} page
         * @memberof pbCsms.FindRepairOrderArgs
         * @instance
         */
        FindRepairOrderArgs.prototype.page = 0;

        /**
         * FindRepairOrderArgs pageSize.
         * @member {number} pageSize
         * @memberof pbCsms.FindRepairOrderArgs
         * @instance
         */
        FindRepairOrderArgs.prototype.pageSize = 0;

        /**
         * FindRepairOrderArgs keyword.
         * @member {string} keyword
         * @memberof pbCsms.FindRepairOrderArgs
         * @instance
         */
        FindRepairOrderArgs.prototype.keyword = "";

        /**
         * FindRepairOrderArgs status.
         * @member {number} status
         * @memberof pbCsms.FindRepairOrderArgs
         * @instance
         */
        FindRepairOrderArgs.prototype.status = 0;

        /**
         * FindRepairOrderArgs urgency.
         * @member {number} urgency
         * @memberof pbCsms.FindRepairOrderArgs
         * @instance
         */
        FindRepairOrderArgs.prototype.urgency = 0;

        /**
         * FindRepairOrderArgs technician.
         * @member {string} technician
         * @memberof pbCsms.FindRepairOrderArgs
         * @instance
         */
        FindRepairOrderArgs.prototype.technician = "";

        /**
         * FindRepairOrderArgs customerId.
         * @member {number|Long} customerId
         * @memberof pbCsms.FindRepairOrderArgs
         * @instance
         */
        FindRepairOrderArgs.prototype.customerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new FindRepairOrderArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindRepairOrderArgs
         * @static
         * @param {pbCsms.IFindRepairOrderArgs=} [properties] Properties to set
         * @returns {pbCsms.FindRepairOrderArgs} FindRepairOrderArgs instance
         */
        FindRepairOrderArgs.create = function create(properties) {
            return new FindRepairOrderArgs(properties);
        };

        /**
         * Encodes the specified FindRepairOrderArgs message. Does not implicitly {@link pbCsms.FindRepairOrderArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindRepairOrderArgs
         * @static
         * @param {pbCsms.IFindRepairOrderArgs} message FindRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.page != null && Object.hasOwnProperty.call(message, "page"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.page);
            if (message.pageSize != null && Object.hasOwnProperty.call(message, "pageSize"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.pageSize);
            if (message.keyword != null && Object.hasOwnProperty.call(message, "keyword"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.keyword);
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.status);
            if (message.urgency != null && Object.hasOwnProperty.call(message, "urgency"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.urgency);
            if (message.technician != null && Object.hasOwnProperty.call(message, "technician"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.technician);
            if (message.customerId != null && Object.hasOwnProperty.call(message, "customerId"))
                writer.uint32(/* id 7, wireType 0 =*/56).int64(message.customerId);
            return writer;
        };

        /**
         * Encodes the specified FindRepairOrderArgs message, length delimited. Does not implicitly {@link pbCsms.FindRepairOrderArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindRepairOrderArgs
         * @static
         * @param {pbCsms.IFindRepairOrderArgs} message FindRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindRepairOrderArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindRepairOrderArgs} FindRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindRepairOrderArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.page = reader.int32();
                        break;
                    }
                case 2: {
                        message.pageSize = reader.int32();
                        break;
                    }
                case 3: {
                        message.keyword = reader.string();
                        break;
                    }
                case 4: {
                        message.status = reader.int32();
                        break;
                    }
                case 5: {
                        message.urgency = reader.int32();
                        break;
                    }
                case 6: {
                        message.technician = reader.string();
                        break;
                    }
                case 7: {
                        message.customerId = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindRepairOrderArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindRepairOrderArgs} FindRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindRepairOrderArgs message.
         * @function verify
         * @memberof pbCsms.FindRepairOrderArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindRepairOrderArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.page != null && message.hasOwnProperty("page"))
                if (!$util.isInteger(message.page))
                    return "page: integer expected";
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                if (!$util.isInteger(message.pageSize))
                    return "pageSize: integer expected";
            if (message.keyword != null && message.hasOwnProperty("keyword"))
                if (!$util.isString(message.keyword))
                    return "keyword: string expected";
            if (message.status != null && message.hasOwnProperty("status"))
                if (!$util.isInteger(message.status))
                    return "status: integer expected";
            if (message.urgency != null && message.hasOwnProperty("urgency"))
                if (!$util.isInteger(message.urgency))
                    return "urgency: integer expected";
            if (message.technician != null && message.hasOwnProperty("technician"))
                if (!$util.isString(message.technician))
                    return "technician: string expected";
            if (message.customerId != null && message.hasOwnProperty("customerId"))
                if (!$util.isInteger(message.customerId) && !(message.customerId && $util.isInteger(message.customerId.low) && $util.isInteger(message.customerId.high)))
                    return "customerId: integer|Long expected";
            return null;
        };

        /**
         * Creates a FindRepairOrderArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindRepairOrderArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindRepairOrderArgs} FindRepairOrderArgs
         */
        FindRepairOrderArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindRepairOrderArgs)
                return object;
            var message = new $root.pbCsms.FindRepairOrderArgs();
            if (object.page != null)
                message.page = object.page | 0;
            if (object.pageSize != null)
                message.pageSize = object.pageSize | 0;
            if (object.keyword != null)
                message.keyword = String(object.keyword);
            if (object.status != null)
                message.status = object.status | 0;
            if (object.urgency != null)
                message.urgency = object.urgency | 0;
            if (object.technician != null)
                message.technician = String(object.technician);
            if (object.customerId != null)
                if ($util.Long)
                    (message.customerId = $util.Long.fromValue(object.customerId)).unsigned = false;
                else if (typeof object.customerId === "string")
                    message.customerId = parseInt(object.customerId, 10);
                else if (typeof object.customerId === "number")
                    message.customerId = object.customerId;
                else if (typeof object.customerId === "object")
                    message.customerId = new $util.LongBits(object.customerId.low >>> 0, object.customerId.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a FindRepairOrderArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindRepairOrderArgs
         * @static
         * @param {pbCsms.FindRepairOrderArgs} message FindRepairOrderArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindRepairOrderArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.page = 0;
                object.pageSize = 0;
                object.keyword = "";
                object.status = 0;
                object.urgency = 0;
                object.technician = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.customerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.customerId = options.longs === String ? "0" : 0;
            }
            if (message.page != null && message.hasOwnProperty("page"))
                object.page = message.page;
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                object.pageSize = message.pageSize;
            if (message.keyword != null && message.hasOwnProperty("keyword"))
                object.keyword = message.keyword;
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = message.status;
            if (message.urgency != null && message.hasOwnProperty("urgency"))
                object.urgency = message.urgency;
            if (message.technician != null && message.hasOwnProperty("technician"))
                object.technician = message.technician;
            if (message.customerId != null && message.hasOwnProperty("customerId"))
                if (typeof message.customerId === "number")
                    object.customerId = options.longs === String ? String(message.customerId) : message.customerId;
                else
                    object.customerId = options.longs === String ? $util.Long.prototype.toString.call(message.customerId) : options.longs === Number ? new $util.LongBits(message.customerId.low >>> 0, message.customerId.high >>> 0).toNumber() : message.customerId;
            return object;
        };

        /**
         * Converts this FindRepairOrderArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.FindRepairOrderArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindRepairOrderArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindRepairOrderArgs
         * @function getTypeUrl
         * @memberof pbCsms.FindRepairOrderArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindRepairOrderArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindRepairOrderArgs";
        };

        return FindRepairOrderArgs;
    })();

    pbCsms.FindRepairOrderReply = (function() {

        /**
         * Properties of a FindRepairOrderReply.
         * @memberof pbCsms
         * @interface IFindRepairOrderReply
         * @property {pbcommon.EnumCode|null} [code] FindRepairOrderReply code
         * @property {string|null} [msg] FindRepairOrderReply msg
         * @property {Array.<pbCsms.IRepairOrder>|null} [data] FindRepairOrderReply data
         * @property {number|null} [total] FindRepairOrderReply total
         */

        /**
         * Constructs a new FindRepairOrderReply.
         * @memberof pbCsms
         * @classdesc Represents a FindRepairOrderReply.
         * @implements IFindRepairOrderReply
         * @constructor
         * @param {pbCsms.IFindRepairOrderReply=} [properties] Properties to set
         */
        function FindRepairOrderReply(properties) {
            this.data = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindRepairOrderReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbCsms.FindRepairOrderReply
         * @instance
         */
        FindRepairOrderReply.prototype.code = 0;

        /**
         * FindRepairOrderReply msg.
         * @member {string} msg
         * @memberof pbCsms.FindRepairOrderReply
         * @instance
         */
        FindRepairOrderReply.prototype.msg = "";

        /**
         * FindRepairOrderReply data.
         * @member {Array.<pbCsms.IRepairOrder>} data
         * @memberof pbCsms.FindRepairOrderReply
         * @instance
         */
        FindRepairOrderReply.prototype.data = $util.emptyArray;

        /**
         * FindRepairOrderReply total.
         * @member {number} total
         * @memberof pbCsms.FindRepairOrderReply
         * @instance
         */
        FindRepairOrderReply.prototype.total = 0;

        /**
         * Creates a new FindRepairOrderReply instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindRepairOrderReply
         * @static
         * @param {pbCsms.IFindRepairOrderReply=} [properties] Properties to set
         * @returns {pbCsms.FindRepairOrderReply} FindRepairOrderReply instance
         */
        FindRepairOrderReply.create = function create(properties) {
            return new FindRepairOrderReply(properties);
        };

        /**
         * Encodes the specified FindRepairOrderReply message. Does not implicitly {@link pbCsms.FindRepairOrderReply.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindRepairOrderReply
         * @static
         * @param {pbCsms.IFindRepairOrderReply} message FindRepairOrderReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && message.data.length)
                for (var i = 0; i < message.data.length; ++i)
                    $root.pbCsms.RepairOrder.encode(message.data[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.total != null && Object.hasOwnProperty.call(message, "total"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.total);
            return writer;
        };

        /**
         * Encodes the specified FindRepairOrderReply message, length delimited. Does not implicitly {@link pbCsms.FindRepairOrderReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindRepairOrderReply
         * @static
         * @param {pbCsms.IFindRepairOrderReply} message FindRepairOrderReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindRepairOrderReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindRepairOrderReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindRepairOrderReply} FindRepairOrderReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindRepairOrderReply();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.msg = reader.string();
                        break;
                    }
                case 3: {
                        if (!(message.data && message.data.length))
                            message.data = [];
                        message.data.push($root.pbCsms.RepairOrder.decode(reader, reader.uint32()));
                        break;
                    }
                case 4: {
                        message.total = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindRepairOrderReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindRepairOrderReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindRepairOrderReply} FindRepairOrderReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindRepairOrderReply message.
         * @function verify
         * @memberof pbCsms.FindRepairOrderReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindRepairOrderReply.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.code != null && message.hasOwnProperty("code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 200:
                case 403:
                case 500:
                case 501:
                case 502:
                case 503:
                case 504:
                case 505:
                case 511:
                case 1001:
                case 1002:
                case 1003:
                case 1004:
                case 2002:
                case 2003:
                case 2004:
                case 2005:
                case 2006:
                case 2007:
                case 2008:
                case 2009:
                case 2010:
                case 2011:
                case 2012:
                case 2013:
                case 2014:
                case 2015:
                case 3001:
                case 3002:
                case 3003:
                case 5001:
                case 5002:
                case 10001:
                case 10002:
                case 20001:
                case 20002:
                case 20003:
                    break;
                }
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.data != null && message.hasOwnProperty("data")) {
                if (!Array.isArray(message.data))
                    return "data: array expected";
                for (var i = 0; i < message.data.length; ++i) {
                    var error = $root.pbCsms.RepairOrder.verify(message.data[i]);
                    if (error)
                        return "data." + error;
                }
            }
            if (message.total != null && message.hasOwnProperty("total"))
                if (!$util.isInteger(message.total))
                    return "total: integer expected";
            return null;
        };

        /**
         * Creates a FindRepairOrderReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindRepairOrderReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindRepairOrderReply} FindRepairOrderReply
         */
        FindRepairOrderReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindRepairOrderReply)
                return object;
            var message = new $root.pbCsms.FindRepairOrderReply();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "None":
            case 0:
                message.code = 0;
                break;
            case "Success":
            case 200:
                message.code = 200;
                break;
            case "Forbidden":
            case 403:
                message.code = 403;
                break;
            case "Fail":
            case 500:
                message.code = 500;
                break;
            case "Unknown":
            case 501:
                message.code = 501;
                break;
            case "Internal":
            case 502:
                message.code = 502;
                break;
            case "Invalid":
            case 503:
                message.code = 503;
                break;
            case "InvalidParam":
            case 504:
                message.code = 504;
                break;
            case "ParamError":
            case 505:
                message.code = 505;
                break;
            case "TooManyRequests":
            case 511:
                message.code = 511;
                break;
            case "FindError":
            case 1001:
                message.code = 1001;
                break;
            case "CreateError":
            case 1002:
                message.code = 1002;
                break;
            case "DeleteError":
            case 1003:
                message.code = 1003;
                break;
            case "UpdateError":
            case 1004:
                message.code = 1004;
                break;
            case "InvalidToken":
            case 2002:
                message.code = 2002;
                break;
            case "InvalidSign":
            case 2003:
                message.code = 2003;
                break;
            case "NotLogin":
            case 2004:
                message.code = 2004;
                break;
            case "LoginTimeout":
            case 2005:
                message.code = 2005;
                break;
            case "LoginError":
            case 2006:
                message.code = 2006;
                break;
            case "LoginForbidden":
            case 2007:
                message.code = 2007;
                break;
            case "LoginExpired":
            case 2008:
                message.code = 2008;
                break;
            case "LoginInvalid":
            case 2009:
                message.code = 2009;
                break;
            case "LoginInvalidPassword":
            case 2010:
                message.code = 2010;
                break;
            case "LoginInvalidUsername":
            case 2011:
                message.code = 2011;
                break;
            case "LoginInvalidEmail":
            case 2012:
                message.code = 2012;
                break;
            case "LoginInvalidPhone":
            case 2013:
                message.code = 2013;
                break;
            case "LoginInvalidUsernameOrEmail":
            case 2014:
                message.code = 2014;
                break;
            case "LoginSocketRepeat":
            case 2015:
                message.code = 2015;
                break;
            case "RoleIsNotExist":
            case 3001:
                message.code = 3001;
                break;
            case "UserIsExist":
            case 3002:
                message.code = 3002;
                break;
            case "UserIsBan":
            case 3003:
                message.code = 3003;
                break;
            case "TalkIsBan":
            case 5001:
                message.code = 5001;
                break;
            case "EnterRoomErr":
            case 5002:
                message.code = 5002;
                break;
            case "HalaChatNeedBuy":
            case 10001:
                message.code = 10001;
                break;
            case "HalaPriceOutRange":
            case 10002:
                message.code = 10002;
                break;
            case "GamePhaseNotMatch":
            case 20001:
                message.code = 20001;
                break;
            case "GameNotStarted":
            case 20002:
                message.code = 20002;
                break;
            case "InsufficientBalance":
            case 20003:
                message.code = 20003;
                break;
            }
            if (object.msg != null)
                message.msg = String(object.msg);
            if (object.data) {
                if (!Array.isArray(object.data))
                    throw TypeError(".pbCsms.FindRepairOrderReply.data: array expected");
                message.data = [];
                for (var i = 0; i < object.data.length; ++i) {
                    if (typeof object.data[i] !== "object")
                        throw TypeError(".pbCsms.FindRepairOrderReply.data: object expected");
                    message.data[i] = $root.pbCsms.RepairOrder.fromObject(object.data[i]);
                }
            }
            if (object.total != null)
                message.total = object.total | 0;
            return message;
        };

        /**
         * Creates a plain object from a FindRepairOrderReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindRepairOrderReply
         * @static
         * @param {pbCsms.FindRepairOrderReply} message FindRepairOrderReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindRepairOrderReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.data = [];
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
                object.total = 0;
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.data && message.data.length) {
                object.data = [];
                for (var j = 0; j < message.data.length; ++j)
                    object.data[j] = $root.pbCsms.RepairOrder.toObject(message.data[j], options);
            }
            if (message.total != null && message.hasOwnProperty("total"))
                object.total = message.total;
            return object;
        };

        /**
         * Converts this FindRepairOrderReply to JSON.
         * @function toJSON
         * @memberof pbCsms.FindRepairOrderReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindRepairOrderReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindRepairOrderReply
         * @function getTypeUrl
         * @memberof pbCsms.FindRepairOrderReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindRepairOrderReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindRepairOrderReply";
        };

        return FindRepairOrderReply;
    })();

    pbCsms.FindRepairOrderByIdReply = (function() {

        /**
         * Properties of a FindRepairOrderByIdReply.
         * @memberof pbCsms
         * @interface IFindRepairOrderByIdReply
         * @property {pbcommon.EnumCode|null} [code] FindRepairOrderByIdReply code
         * @property {string|null} [msg] FindRepairOrderByIdReply msg
         * @property {pbCsms.IRepairOrder|null} [data] FindRepairOrderByIdReply data
         */

        /**
         * Constructs a new FindRepairOrderByIdReply.
         * @memberof pbCsms
         * @classdesc Represents a FindRepairOrderByIdReply.
         * @implements IFindRepairOrderByIdReply
         * @constructor
         * @param {pbCsms.IFindRepairOrderByIdReply=} [properties] Properties to set
         */
        function FindRepairOrderByIdReply(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindRepairOrderByIdReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbCsms.FindRepairOrderByIdReply
         * @instance
         */
        FindRepairOrderByIdReply.prototype.code = 0;

        /**
         * FindRepairOrderByIdReply msg.
         * @member {string} msg
         * @memberof pbCsms.FindRepairOrderByIdReply
         * @instance
         */
        FindRepairOrderByIdReply.prototype.msg = "";

        /**
         * FindRepairOrderByIdReply data.
         * @member {pbCsms.IRepairOrder|null|undefined} data
         * @memberof pbCsms.FindRepairOrderByIdReply
         * @instance
         */
        FindRepairOrderByIdReply.prototype.data = null;

        /**
         * Creates a new FindRepairOrderByIdReply instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindRepairOrderByIdReply
         * @static
         * @param {pbCsms.IFindRepairOrderByIdReply=} [properties] Properties to set
         * @returns {pbCsms.FindRepairOrderByIdReply} FindRepairOrderByIdReply instance
         */
        FindRepairOrderByIdReply.create = function create(properties) {
            return new FindRepairOrderByIdReply(properties);
        };

        /**
         * Encodes the specified FindRepairOrderByIdReply message. Does not implicitly {@link pbCsms.FindRepairOrderByIdReply.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindRepairOrderByIdReply
         * @static
         * @param {pbCsms.IFindRepairOrderByIdReply} message FindRepairOrderByIdReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderByIdReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                $root.pbCsms.RepairOrder.encode(message.data, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified FindRepairOrderByIdReply message, length delimited. Does not implicitly {@link pbCsms.FindRepairOrderByIdReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindRepairOrderByIdReply
         * @static
         * @param {pbCsms.IFindRepairOrderByIdReply} message FindRepairOrderByIdReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderByIdReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindRepairOrderByIdReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindRepairOrderByIdReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindRepairOrderByIdReply} FindRepairOrderByIdReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderByIdReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindRepairOrderByIdReply();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.msg = reader.string();
                        break;
                    }
                case 3: {
                        message.data = $root.pbCsms.RepairOrder.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindRepairOrderByIdReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindRepairOrderByIdReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindRepairOrderByIdReply} FindRepairOrderByIdReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderByIdReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindRepairOrderByIdReply message.
         * @function verify
         * @memberof pbCsms.FindRepairOrderByIdReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindRepairOrderByIdReply.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.code != null && message.hasOwnProperty("code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 200:
                case 403:
                case 500:
                case 501:
                case 502:
                case 503:
                case 504:
                case 505:
                case 511:
                case 1001:
                case 1002:
                case 1003:
                case 1004:
                case 2002:
                case 2003:
                case 2004:
                case 2005:
                case 2006:
                case 2007:
                case 2008:
                case 2009:
                case 2010:
                case 2011:
                case 2012:
                case 2013:
                case 2014:
                case 2015:
                case 3001:
                case 3002:
                case 3003:
                case 5001:
                case 5002:
                case 10001:
                case 10002:
                case 20001:
                case 20002:
                case 20003:
                    break;
                }
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.data != null && message.hasOwnProperty("data")) {
                var error = $root.pbCsms.RepairOrder.verify(message.data);
                if (error)
                    return "data." + error;
            }
            return null;
        };

        /**
         * Creates a FindRepairOrderByIdReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindRepairOrderByIdReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindRepairOrderByIdReply} FindRepairOrderByIdReply
         */
        FindRepairOrderByIdReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindRepairOrderByIdReply)
                return object;
            var message = new $root.pbCsms.FindRepairOrderByIdReply();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "None":
            case 0:
                message.code = 0;
                break;
            case "Success":
            case 200:
                message.code = 200;
                break;
            case "Forbidden":
            case 403:
                message.code = 403;
                break;
            case "Fail":
            case 500:
                message.code = 500;
                break;
            case "Unknown":
            case 501:
                message.code = 501;
                break;
            case "Internal":
            case 502:
                message.code = 502;
                break;
            case "Invalid":
            case 503:
                message.code = 503;
                break;
            case "InvalidParam":
            case 504:
                message.code = 504;
                break;
            case "ParamError":
            case 505:
                message.code = 505;
                break;
            case "TooManyRequests":
            case 511:
                message.code = 511;
                break;
            case "FindError":
            case 1001:
                message.code = 1001;
                break;
            case "CreateError":
            case 1002:
                message.code = 1002;
                break;
            case "DeleteError":
            case 1003:
                message.code = 1003;
                break;
            case "UpdateError":
            case 1004:
                message.code = 1004;
                break;
            case "InvalidToken":
            case 2002:
                message.code = 2002;
                break;
            case "InvalidSign":
            case 2003:
                message.code = 2003;
                break;
            case "NotLogin":
            case 2004:
                message.code = 2004;
                break;
            case "LoginTimeout":
            case 2005:
                message.code = 2005;
                break;
            case "LoginError":
            case 2006:
                message.code = 2006;
                break;
            case "LoginForbidden":
            case 2007:
                message.code = 2007;
                break;
            case "LoginExpired":
            case 2008:
                message.code = 2008;
                break;
            case "LoginInvalid":
            case 2009:
                message.code = 2009;
                break;
            case "LoginInvalidPassword":
            case 2010:
                message.code = 2010;
                break;
            case "LoginInvalidUsername":
            case 2011:
                message.code = 2011;
                break;
            case "LoginInvalidEmail":
            case 2012:
                message.code = 2012;
                break;
            case "LoginInvalidPhone":
            case 2013:
                message.code = 2013;
                break;
            case "LoginInvalidUsernameOrEmail":
            case 2014:
                message.code = 2014;
                break;
            case "LoginSocketRepeat":
            case 2015:
                message.code = 2015;
                break;
            case "RoleIsNotExist":
            case 3001:
                message.code = 3001;
                break;
            case "UserIsExist":
            case 3002:
                message.code = 3002;
                break;
            case "UserIsBan":
            case 3003:
                message.code = 3003;
                break;
            case "TalkIsBan":
            case 5001:
                message.code = 5001;
                break;
            case "EnterRoomErr":
            case 5002:
                message.code = 5002;
                break;
            case "HalaChatNeedBuy":
            case 10001:
                message.code = 10001;
                break;
            case "HalaPriceOutRange":
            case 10002:
                message.code = 10002;
                break;
            case "GamePhaseNotMatch":
            case 20001:
                message.code = 20001;
                break;
            case "GameNotStarted":
            case 20002:
                message.code = 20002;
                break;
            case "InsufficientBalance":
            case 20003:
                message.code = 20003;
                break;
            }
            if (object.msg != null)
                message.msg = String(object.msg);
            if (object.data != null) {
                if (typeof object.data !== "object")
                    throw TypeError(".pbCsms.FindRepairOrderByIdReply.data: object expected");
                message.data = $root.pbCsms.RepairOrder.fromObject(object.data);
            }
            return message;
        };

        /**
         * Creates a plain object from a FindRepairOrderByIdReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindRepairOrderByIdReply
         * @static
         * @param {pbCsms.FindRepairOrderByIdReply} message FindRepairOrderByIdReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindRepairOrderByIdReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
                object.data = null;
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.data != null && message.hasOwnProperty("data"))
                object.data = $root.pbCsms.RepairOrder.toObject(message.data, options);
            return object;
        };

        /**
         * Converts this FindRepairOrderByIdReply to JSON.
         * @function toJSON
         * @memberof pbCsms.FindRepairOrderByIdReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindRepairOrderByIdReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindRepairOrderByIdReply
         * @function getTypeUrl
         * @memberof pbCsms.FindRepairOrderByIdReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindRepairOrderByIdReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindRepairOrderByIdReply";
        };

        return FindRepairOrderByIdReply;
    })();

    pbCsms.FindRepairOrderItemReply = (function() {

        /**
         * Properties of a FindRepairOrderItemReply.
         * @memberof pbCsms
         * @interface IFindRepairOrderItemReply
         * @property {pbcommon.EnumCode|null} [code] FindRepairOrderItemReply code
         * @property {string|null} [msg] FindRepairOrderItemReply msg
         * @property {Array.<pbCsms.IRepairOrderItem>|null} [data] FindRepairOrderItemReply data
         */

        /**
         * Constructs a new FindRepairOrderItemReply.
         * @memberof pbCsms
         * @classdesc Represents a FindRepairOrderItemReply.
         * @implements IFindRepairOrderItemReply
         * @constructor
         * @param {pbCsms.IFindRepairOrderItemReply=} [properties] Properties to set
         */
        function FindRepairOrderItemReply(properties) {
            this.data = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindRepairOrderItemReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbCsms.FindRepairOrderItemReply
         * @instance
         */
        FindRepairOrderItemReply.prototype.code = 0;

        /**
         * FindRepairOrderItemReply msg.
         * @member {string} msg
         * @memberof pbCsms.FindRepairOrderItemReply
         * @instance
         */
        FindRepairOrderItemReply.prototype.msg = "";

        /**
         * FindRepairOrderItemReply data.
         * @member {Array.<pbCsms.IRepairOrderItem>} data
         * @memberof pbCsms.FindRepairOrderItemReply
         * @instance
         */
        FindRepairOrderItemReply.prototype.data = $util.emptyArray;

        /**
         * Creates a new FindRepairOrderItemReply instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindRepairOrderItemReply
         * @static
         * @param {pbCsms.IFindRepairOrderItemReply=} [properties] Properties to set
         * @returns {pbCsms.FindRepairOrderItemReply} FindRepairOrderItemReply instance
         */
        FindRepairOrderItemReply.create = function create(properties) {
            return new FindRepairOrderItemReply(properties);
        };

        /**
         * Encodes the specified FindRepairOrderItemReply message. Does not implicitly {@link pbCsms.FindRepairOrderItemReply.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindRepairOrderItemReply
         * @static
         * @param {pbCsms.IFindRepairOrderItemReply} message FindRepairOrderItemReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderItemReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && message.data.length)
                for (var i = 0; i < message.data.length; ++i)
                    $root.pbCsms.RepairOrderItem.encode(message.data[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified FindRepairOrderItemReply message, length delimited. Does not implicitly {@link pbCsms.FindRepairOrderItemReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindRepairOrderItemReply
         * @static
         * @param {pbCsms.IFindRepairOrderItemReply} message FindRepairOrderItemReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderItemReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindRepairOrderItemReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindRepairOrderItemReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindRepairOrderItemReply} FindRepairOrderItemReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderItemReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindRepairOrderItemReply();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.msg = reader.string();
                        break;
                    }
                case 3: {
                        if (!(message.data && message.data.length))
                            message.data = [];
                        message.data.push($root.pbCsms.RepairOrderItem.decode(reader, reader.uint32()));
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindRepairOrderItemReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindRepairOrderItemReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindRepairOrderItemReply} FindRepairOrderItemReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderItemReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindRepairOrderItemReply message.
         * @function verify
         * @memberof pbCsms.FindRepairOrderItemReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindRepairOrderItemReply.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.code != null && message.hasOwnProperty("code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 200:
                case 403:
                case 500:
                case 501:
                case 502:
                case 503:
                case 504:
                case 505:
                case 511:
                case 1001:
                case 1002:
                case 1003:
                case 1004:
                case 2002:
                case 2003:
                case 2004:
                case 2005:
                case 2006:
                case 2007:
                case 2008:
                case 2009:
                case 2010:
                case 2011:
                case 2012:
                case 2013:
                case 2014:
                case 2015:
                case 3001:
                case 3002:
                case 3003:
                case 5001:
                case 5002:
                case 10001:
                case 10002:
                case 20001:
                case 20002:
                case 20003:
                    break;
                }
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.data != null && message.hasOwnProperty("data")) {
                if (!Array.isArray(message.data))
                    return "data: array expected";
                for (var i = 0; i < message.data.length; ++i) {
                    var error = $root.pbCsms.RepairOrderItem.verify(message.data[i]);
                    if (error)
                        return "data." + error;
                }
            }
            return null;
        };

        /**
         * Creates a FindRepairOrderItemReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindRepairOrderItemReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindRepairOrderItemReply} FindRepairOrderItemReply
         */
        FindRepairOrderItemReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindRepairOrderItemReply)
                return object;
            var message = new $root.pbCsms.FindRepairOrderItemReply();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "None":
            case 0:
                message.code = 0;
                break;
            case "Success":
            case 200:
                message.code = 200;
                break;
            case "Forbidden":
            case 403:
                message.code = 403;
                break;
            case "Fail":
            case 500:
                message.code = 500;
                break;
            case "Unknown":
            case 501:
                message.code = 501;
                break;
            case "Internal":
            case 502:
                message.code = 502;
                break;
            case "Invalid":
            case 503:
                message.code = 503;
                break;
            case "InvalidParam":
            case 504:
                message.code = 504;
                break;
            case "ParamError":
            case 505:
                message.code = 505;
                break;
            case "TooManyRequests":
            case 511:
                message.code = 511;
                break;
            case "FindError":
            case 1001:
                message.code = 1001;
                break;
            case "CreateError":
            case 1002:
                message.code = 1002;
                break;
            case "DeleteError":
            case 1003:
                message.code = 1003;
                break;
            case "UpdateError":
            case 1004:
                message.code = 1004;
                break;
            case "InvalidToken":
            case 2002:
                message.code = 2002;
                break;
            case "InvalidSign":
            case 2003:
                message.code = 2003;
                break;
            case "NotLogin":
            case 2004:
                message.code = 2004;
                break;
            case "LoginTimeout":
            case 2005:
                message.code = 2005;
                break;
            case "LoginError":
            case 2006:
                message.code = 2006;
                break;
            case "LoginForbidden":
            case 2007:
                message.code = 2007;
                break;
            case "LoginExpired":
            case 2008:
                message.code = 2008;
                break;
            case "LoginInvalid":
            case 2009:
                message.code = 2009;
                break;
            case "LoginInvalidPassword":
            case 2010:
                message.code = 2010;
                break;
            case "LoginInvalidUsername":
            case 2011:
                message.code = 2011;
                break;
            case "LoginInvalidEmail":
            case 2012:
                message.code = 2012;
                break;
            case "LoginInvalidPhone":
            case 2013:
                message.code = 2013;
                break;
            case "LoginInvalidUsernameOrEmail":
            case 2014:
                message.code = 2014;
                break;
            case "LoginSocketRepeat":
            case 2015:
                message.code = 2015;
                break;
            case "RoleIsNotExist":
            case 3001:
                message.code = 3001;
                break;
            case "UserIsExist":
            case 3002:
                message.code = 3002;
                break;
            case "UserIsBan":
            case 3003:
                message.code = 3003;
                break;
            case "TalkIsBan":
            case 5001:
                message.code = 5001;
                break;
            case "EnterRoomErr":
            case 5002:
                message.code = 5002;
                break;
            case "HalaChatNeedBuy":
            case 10001:
                message.code = 10001;
                break;
            case "HalaPriceOutRange":
            case 10002:
                message.code = 10002;
                break;
            case "GamePhaseNotMatch":
            case 20001:
                message.code = 20001;
                break;
            case "GameNotStarted":
            case 20002:
                message.code = 20002;
                break;
            case "InsufficientBalance":
            case 20003:
                message.code = 20003;
                break;
            }
            if (object.msg != null)
                message.msg = String(object.msg);
            if (object.data) {
                if (!Array.isArray(object.data))
                    throw TypeError(".pbCsms.FindRepairOrderItemReply.data: array expected");
                message.data = [];
                for (var i = 0; i < object.data.length; ++i) {
                    if (typeof object.data[i] !== "object")
                        throw TypeError(".pbCsms.FindRepairOrderItemReply.data: object expected");
                    message.data[i] = $root.pbCsms.RepairOrderItem.fromObject(object.data[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a FindRepairOrderItemReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindRepairOrderItemReply
         * @static
         * @param {pbCsms.FindRepairOrderItemReply} message FindRepairOrderItemReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindRepairOrderItemReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.data = [];
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.data && message.data.length) {
                object.data = [];
                for (var j = 0; j < message.data.length; ++j)
                    object.data[j] = $root.pbCsms.RepairOrderItem.toObject(message.data[j], options);
            }
            return object;
        };

        /**
         * Converts this FindRepairOrderItemReply to JSON.
         * @function toJSON
         * @memberof pbCsms.FindRepairOrderItemReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindRepairOrderItemReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindRepairOrderItemReply
         * @function getTypeUrl
         * @memberof pbCsms.FindRepairOrderItemReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindRepairOrderItemReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindRepairOrderItemReply";
        };

        return FindRepairOrderItemReply;
    })();

    pbCsms.FindRepairOrderItemsByOrderIdsArgs = (function() {

        /**
         * Properties of a FindRepairOrderItemsByOrderIdsArgs.
         * @memberof pbCsms
         * @interface IFindRepairOrderItemsByOrderIdsArgs
         * @property {Array.<number|Long>|null} [orderIds] FindRepairOrderItemsByOrderIdsArgs orderIds
         */

        /**
         * Constructs a new FindRepairOrderItemsByOrderIdsArgs.
         * @memberof pbCsms
         * @classdesc Represents a FindRepairOrderItemsByOrderIdsArgs.
         * @implements IFindRepairOrderItemsByOrderIdsArgs
         * @constructor
         * @param {pbCsms.IFindRepairOrderItemsByOrderIdsArgs=} [properties] Properties to set
         */
        function FindRepairOrderItemsByOrderIdsArgs(properties) {
            this.orderIds = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindRepairOrderItemsByOrderIdsArgs orderIds.
         * @member {Array.<number|Long>} orderIds
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsArgs
         * @instance
         */
        FindRepairOrderItemsByOrderIdsArgs.prototype.orderIds = $util.emptyArray;

        /**
         * Creates a new FindRepairOrderItemsByOrderIdsArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsArgs
         * @static
         * @param {pbCsms.IFindRepairOrderItemsByOrderIdsArgs=} [properties] Properties to set
         * @returns {pbCsms.FindRepairOrderItemsByOrderIdsArgs} FindRepairOrderItemsByOrderIdsArgs instance
         */
        FindRepairOrderItemsByOrderIdsArgs.create = function create(properties) {
            return new FindRepairOrderItemsByOrderIdsArgs(properties);
        };

        /**
         * Encodes the specified FindRepairOrderItemsByOrderIdsArgs message. Does not implicitly {@link pbCsms.FindRepairOrderItemsByOrderIdsArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsArgs
         * @static
         * @param {pbCsms.IFindRepairOrderItemsByOrderIdsArgs} message FindRepairOrderItemsByOrderIdsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderItemsByOrderIdsArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.orderIds != null && message.orderIds.length) {
                writer.uint32(/* id 1, wireType 2 =*/10).fork();
                for (var i = 0; i < message.orderIds.length; ++i)
                    writer.int64(message.orderIds[i]);
                writer.ldelim();
            }
            return writer;
        };

        /**
         * Encodes the specified FindRepairOrderItemsByOrderIdsArgs message, length delimited. Does not implicitly {@link pbCsms.FindRepairOrderItemsByOrderIdsArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsArgs
         * @static
         * @param {pbCsms.IFindRepairOrderItemsByOrderIdsArgs} message FindRepairOrderItemsByOrderIdsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderItemsByOrderIdsArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindRepairOrderItemsByOrderIdsArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindRepairOrderItemsByOrderIdsArgs} FindRepairOrderItemsByOrderIdsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderItemsByOrderIdsArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindRepairOrderItemsByOrderIdsArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        if (!(message.orderIds && message.orderIds.length))
                            message.orderIds = [];
                        if ((tag & 7) === 2) {
                            var end2 = reader.uint32() + reader.pos;
                            while (reader.pos < end2)
                                message.orderIds.push(reader.int64());
                        } else
                            message.orderIds.push(reader.int64());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindRepairOrderItemsByOrderIdsArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindRepairOrderItemsByOrderIdsArgs} FindRepairOrderItemsByOrderIdsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderItemsByOrderIdsArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindRepairOrderItemsByOrderIdsArgs message.
         * @function verify
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindRepairOrderItemsByOrderIdsArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.orderIds != null && message.hasOwnProperty("orderIds")) {
                if (!Array.isArray(message.orderIds))
                    return "orderIds: array expected";
                for (var i = 0; i < message.orderIds.length; ++i)
                    if (!$util.isInteger(message.orderIds[i]) && !(message.orderIds[i] && $util.isInteger(message.orderIds[i].low) && $util.isInteger(message.orderIds[i].high)))
                        return "orderIds: integer|Long[] expected";
            }
            return null;
        };

        /**
         * Creates a FindRepairOrderItemsByOrderIdsArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindRepairOrderItemsByOrderIdsArgs} FindRepairOrderItemsByOrderIdsArgs
         */
        FindRepairOrderItemsByOrderIdsArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindRepairOrderItemsByOrderIdsArgs)
                return object;
            var message = new $root.pbCsms.FindRepairOrderItemsByOrderIdsArgs();
            if (object.orderIds) {
                if (!Array.isArray(object.orderIds))
                    throw TypeError(".pbCsms.FindRepairOrderItemsByOrderIdsArgs.orderIds: array expected");
                message.orderIds = [];
                for (var i = 0; i < object.orderIds.length; ++i)
                    if ($util.Long)
                        (message.orderIds[i] = $util.Long.fromValue(object.orderIds[i])).unsigned = false;
                    else if (typeof object.orderIds[i] === "string")
                        message.orderIds[i] = parseInt(object.orderIds[i], 10);
                    else if (typeof object.orderIds[i] === "number")
                        message.orderIds[i] = object.orderIds[i];
                    else if (typeof object.orderIds[i] === "object")
                        message.orderIds[i] = new $util.LongBits(object.orderIds[i].low >>> 0, object.orderIds[i].high >>> 0).toNumber();
            }
            return message;
        };

        /**
         * Creates a plain object from a FindRepairOrderItemsByOrderIdsArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsArgs
         * @static
         * @param {pbCsms.FindRepairOrderItemsByOrderIdsArgs} message FindRepairOrderItemsByOrderIdsArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindRepairOrderItemsByOrderIdsArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.orderIds = [];
            if (message.orderIds && message.orderIds.length) {
                object.orderIds = [];
                for (var j = 0; j < message.orderIds.length; ++j)
                    if (typeof message.orderIds[j] === "number")
                        object.orderIds[j] = options.longs === String ? String(message.orderIds[j]) : message.orderIds[j];
                    else
                        object.orderIds[j] = options.longs === String ? $util.Long.prototype.toString.call(message.orderIds[j]) : options.longs === Number ? new $util.LongBits(message.orderIds[j].low >>> 0, message.orderIds[j].high >>> 0).toNumber() : message.orderIds[j];
            }
            return object;
        };

        /**
         * Converts this FindRepairOrderItemsByOrderIdsArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindRepairOrderItemsByOrderIdsArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindRepairOrderItemsByOrderIdsArgs
         * @function getTypeUrl
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindRepairOrderItemsByOrderIdsArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindRepairOrderItemsByOrderIdsArgs";
        };

        return FindRepairOrderItemsByOrderIdsArgs;
    })();

    pbCsms.FindRepairOrderItemsByOrderIdsReply = (function() {

        /**
         * Properties of a FindRepairOrderItemsByOrderIdsReply.
         * @memberof pbCsms
         * @interface IFindRepairOrderItemsByOrderIdsReply
         * @property {pbcommon.EnumCode|null} [code] FindRepairOrderItemsByOrderIdsReply code
         * @property {string|null} [msg] FindRepairOrderItemsByOrderIdsReply msg
         * @property {Array.<pbCsms.IRepairOrderItem>|null} [data] FindRepairOrderItemsByOrderIdsReply data
         */

        /**
         * Constructs a new FindRepairOrderItemsByOrderIdsReply.
         * @memberof pbCsms
         * @classdesc Represents a FindRepairOrderItemsByOrderIdsReply.
         * @implements IFindRepairOrderItemsByOrderIdsReply
         * @constructor
         * @param {pbCsms.IFindRepairOrderItemsByOrderIdsReply=} [properties] Properties to set
         */
        function FindRepairOrderItemsByOrderIdsReply(properties) {
            this.data = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindRepairOrderItemsByOrderIdsReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsReply
         * @instance
         */
        FindRepairOrderItemsByOrderIdsReply.prototype.code = 0;

        /**
         * FindRepairOrderItemsByOrderIdsReply msg.
         * @member {string} msg
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsReply
         * @instance
         */
        FindRepairOrderItemsByOrderIdsReply.prototype.msg = "";

        /**
         * FindRepairOrderItemsByOrderIdsReply data.
         * @member {Array.<pbCsms.IRepairOrderItem>} data
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsReply
         * @instance
         */
        FindRepairOrderItemsByOrderIdsReply.prototype.data = $util.emptyArray;

        /**
         * Creates a new FindRepairOrderItemsByOrderIdsReply instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsReply
         * @static
         * @param {pbCsms.IFindRepairOrderItemsByOrderIdsReply=} [properties] Properties to set
         * @returns {pbCsms.FindRepairOrderItemsByOrderIdsReply} FindRepairOrderItemsByOrderIdsReply instance
         */
        FindRepairOrderItemsByOrderIdsReply.create = function create(properties) {
            return new FindRepairOrderItemsByOrderIdsReply(properties);
        };

        /**
         * Encodes the specified FindRepairOrderItemsByOrderIdsReply message. Does not implicitly {@link pbCsms.FindRepairOrderItemsByOrderIdsReply.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsReply
         * @static
         * @param {pbCsms.IFindRepairOrderItemsByOrderIdsReply} message FindRepairOrderItemsByOrderIdsReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderItemsByOrderIdsReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && message.data.length)
                for (var i = 0; i < message.data.length; ++i)
                    $root.pbCsms.RepairOrderItem.encode(message.data[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified FindRepairOrderItemsByOrderIdsReply message, length delimited. Does not implicitly {@link pbCsms.FindRepairOrderItemsByOrderIdsReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsReply
         * @static
         * @param {pbCsms.IFindRepairOrderItemsByOrderIdsReply} message FindRepairOrderItemsByOrderIdsReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderItemsByOrderIdsReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindRepairOrderItemsByOrderIdsReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindRepairOrderItemsByOrderIdsReply} FindRepairOrderItemsByOrderIdsReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderItemsByOrderIdsReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindRepairOrderItemsByOrderIdsReply();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.msg = reader.string();
                        break;
                    }
                case 3: {
                        if (!(message.data && message.data.length))
                            message.data = [];
                        message.data.push($root.pbCsms.RepairOrderItem.decode(reader, reader.uint32()));
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindRepairOrderItemsByOrderIdsReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindRepairOrderItemsByOrderIdsReply} FindRepairOrderItemsByOrderIdsReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderItemsByOrderIdsReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindRepairOrderItemsByOrderIdsReply message.
         * @function verify
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindRepairOrderItemsByOrderIdsReply.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.code != null && message.hasOwnProperty("code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 200:
                case 403:
                case 500:
                case 501:
                case 502:
                case 503:
                case 504:
                case 505:
                case 511:
                case 1001:
                case 1002:
                case 1003:
                case 1004:
                case 2002:
                case 2003:
                case 2004:
                case 2005:
                case 2006:
                case 2007:
                case 2008:
                case 2009:
                case 2010:
                case 2011:
                case 2012:
                case 2013:
                case 2014:
                case 2015:
                case 3001:
                case 3002:
                case 3003:
                case 5001:
                case 5002:
                case 10001:
                case 10002:
                case 20001:
                case 20002:
                case 20003:
                    break;
                }
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.data != null && message.hasOwnProperty("data")) {
                if (!Array.isArray(message.data))
                    return "data: array expected";
                for (var i = 0; i < message.data.length; ++i) {
                    var error = $root.pbCsms.RepairOrderItem.verify(message.data[i]);
                    if (error)
                        return "data." + error;
                }
            }
            return null;
        };

        /**
         * Creates a FindRepairOrderItemsByOrderIdsReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindRepairOrderItemsByOrderIdsReply} FindRepairOrderItemsByOrderIdsReply
         */
        FindRepairOrderItemsByOrderIdsReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindRepairOrderItemsByOrderIdsReply)
                return object;
            var message = new $root.pbCsms.FindRepairOrderItemsByOrderIdsReply();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "None":
            case 0:
                message.code = 0;
                break;
            case "Success":
            case 200:
                message.code = 200;
                break;
            case "Forbidden":
            case 403:
                message.code = 403;
                break;
            case "Fail":
            case 500:
                message.code = 500;
                break;
            case "Unknown":
            case 501:
                message.code = 501;
                break;
            case "Internal":
            case 502:
                message.code = 502;
                break;
            case "Invalid":
            case 503:
                message.code = 503;
                break;
            case "InvalidParam":
            case 504:
                message.code = 504;
                break;
            case "ParamError":
            case 505:
                message.code = 505;
                break;
            case "TooManyRequests":
            case 511:
                message.code = 511;
                break;
            case "FindError":
            case 1001:
                message.code = 1001;
                break;
            case "CreateError":
            case 1002:
                message.code = 1002;
                break;
            case "DeleteError":
            case 1003:
                message.code = 1003;
                break;
            case "UpdateError":
            case 1004:
                message.code = 1004;
                break;
            case "InvalidToken":
            case 2002:
                message.code = 2002;
                break;
            case "InvalidSign":
            case 2003:
                message.code = 2003;
                break;
            case "NotLogin":
            case 2004:
                message.code = 2004;
                break;
            case "LoginTimeout":
            case 2005:
                message.code = 2005;
                break;
            case "LoginError":
            case 2006:
                message.code = 2006;
                break;
            case "LoginForbidden":
            case 2007:
                message.code = 2007;
                break;
            case "LoginExpired":
            case 2008:
                message.code = 2008;
                break;
            case "LoginInvalid":
            case 2009:
                message.code = 2009;
                break;
            case "LoginInvalidPassword":
            case 2010:
                message.code = 2010;
                break;
            case "LoginInvalidUsername":
            case 2011:
                message.code = 2011;
                break;
            case "LoginInvalidEmail":
            case 2012:
                message.code = 2012;
                break;
            case "LoginInvalidPhone":
            case 2013:
                message.code = 2013;
                break;
            case "LoginInvalidUsernameOrEmail":
            case 2014:
                message.code = 2014;
                break;
            case "LoginSocketRepeat":
            case 2015:
                message.code = 2015;
                break;
            case "RoleIsNotExist":
            case 3001:
                message.code = 3001;
                break;
            case "UserIsExist":
            case 3002:
                message.code = 3002;
                break;
            case "UserIsBan":
            case 3003:
                message.code = 3003;
                break;
            case "TalkIsBan":
            case 5001:
                message.code = 5001;
                break;
            case "EnterRoomErr":
            case 5002:
                message.code = 5002;
                break;
            case "HalaChatNeedBuy":
            case 10001:
                message.code = 10001;
                break;
            case "HalaPriceOutRange":
            case 10002:
                message.code = 10002;
                break;
            case "GamePhaseNotMatch":
            case 20001:
                message.code = 20001;
                break;
            case "GameNotStarted":
            case 20002:
                message.code = 20002;
                break;
            case "InsufficientBalance":
            case 20003:
                message.code = 20003;
                break;
            }
            if (object.msg != null)
                message.msg = String(object.msg);
            if (object.data) {
                if (!Array.isArray(object.data))
                    throw TypeError(".pbCsms.FindRepairOrderItemsByOrderIdsReply.data: array expected");
                message.data = [];
                for (var i = 0; i < object.data.length; ++i) {
                    if (typeof object.data[i] !== "object")
                        throw TypeError(".pbCsms.FindRepairOrderItemsByOrderIdsReply.data: object expected");
                    message.data[i] = $root.pbCsms.RepairOrderItem.fromObject(object.data[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a FindRepairOrderItemsByOrderIdsReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsReply
         * @static
         * @param {pbCsms.FindRepairOrderItemsByOrderIdsReply} message FindRepairOrderItemsByOrderIdsReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindRepairOrderItemsByOrderIdsReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.data = [];
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.data && message.data.length) {
                object.data = [];
                for (var j = 0; j < message.data.length; ++j)
                    object.data[j] = $root.pbCsms.RepairOrderItem.toObject(message.data[j], options);
            }
            return object;
        };

        /**
         * Converts this FindRepairOrderItemsByOrderIdsReply to JSON.
         * @function toJSON
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindRepairOrderItemsByOrderIdsReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindRepairOrderItemsByOrderIdsReply
         * @function getTypeUrl
         * @memberof pbCsms.FindRepairOrderItemsByOrderIdsReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindRepairOrderItemsByOrderIdsReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindRepairOrderItemsByOrderIdsReply";
        };

        return FindRepairOrderItemsByOrderIdsReply;
    })();

    pbCsms.UpdateRepairOrderItemsArgs = (function() {

        /**
         * Properties of an UpdateRepairOrderItemsArgs.
         * @memberof pbCsms
         * @interface IUpdateRepairOrderItemsArgs
         * @property {number|Long|null} [repairOrderId] UpdateRepairOrderItemsArgs repairOrderId
         * @property {Array.<pbCsms.IRepairOrderItem>|null} [items] UpdateRepairOrderItemsArgs items
         */

        /**
         * Constructs a new UpdateRepairOrderItemsArgs.
         * @memberof pbCsms
         * @classdesc Represents an UpdateRepairOrderItemsArgs.
         * @implements IUpdateRepairOrderItemsArgs
         * @constructor
         * @param {pbCsms.IUpdateRepairOrderItemsArgs=} [properties] Properties to set
         */
        function UpdateRepairOrderItemsArgs(properties) {
            this.items = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UpdateRepairOrderItemsArgs repairOrderId.
         * @member {number|Long} repairOrderId
         * @memberof pbCsms.UpdateRepairOrderItemsArgs
         * @instance
         */
        UpdateRepairOrderItemsArgs.prototype.repairOrderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UpdateRepairOrderItemsArgs items.
         * @member {Array.<pbCsms.IRepairOrderItem>} items
         * @memberof pbCsms.UpdateRepairOrderItemsArgs
         * @instance
         */
        UpdateRepairOrderItemsArgs.prototype.items = $util.emptyArray;

        /**
         * Creates a new UpdateRepairOrderItemsArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.UpdateRepairOrderItemsArgs
         * @static
         * @param {pbCsms.IUpdateRepairOrderItemsArgs=} [properties] Properties to set
         * @returns {pbCsms.UpdateRepairOrderItemsArgs} UpdateRepairOrderItemsArgs instance
         */
        UpdateRepairOrderItemsArgs.create = function create(properties) {
            return new UpdateRepairOrderItemsArgs(properties);
        };

        /**
         * Encodes the specified UpdateRepairOrderItemsArgs message. Does not implicitly {@link pbCsms.UpdateRepairOrderItemsArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.UpdateRepairOrderItemsArgs
         * @static
         * @param {pbCsms.IUpdateRepairOrderItemsArgs} message UpdateRepairOrderItemsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateRepairOrderItemsArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.repairOrderId != null && Object.hasOwnProperty.call(message, "repairOrderId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.repairOrderId);
            if (message.items != null && message.items.length)
                for (var i = 0; i < message.items.length; ++i)
                    $root.pbCsms.RepairOrderItem.encode(message.items[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified UpdateRepairOrderItemsArgs message, length delimited. Does not implicitly {@link pbCsms.UpdateRepairOrderItemsArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.UpdateRepairOrderItemsArgs
         * @static
         * @param {pbCsms.IUpdateRepairOrderItemsArgs} message UpdateRepairOrderItemsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateRepairOrderItemsArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UpdateRepairOrderItemsArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.UpdateRepairOrderItemsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.UpdateRepairOrderItemsArgs} UpdateRepairOrderItemsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateRepairOrderItemsArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.UpdateRepairOrderItemsArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.repairOrderId = reader.int64();
                        break;
                    }
                case 2: {
                        if (!(message.items && message.items.length))
                            message.items = [];
                        message.items.push($root.pbCsms.RepairOrderItem.decode(reader, reader.uint32()));
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UpdateRepairOrderItemsArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.UpdateRepairOrderItemsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.UpdateRepairOrderItemsArgs} UpdateRepairOrderItemsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateRepairOrderItemsArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UpdateRepairOrderItemsArgs message.
         * @function verify
         * @memberof pbCsms.UpdateRepairOrderItemsArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UpdateRepairOrderItemsArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (!$util.isInteger(message.repairOrderId) && !(message.repairOrderId && $util.isInteger(message.repairOrderId.low) && $util.isInteger(message.repairOrderId.high)))
                    return "repairOrderId: integer|Long expected";
            if (message.items != null && message.hasOwnProperty("items")) {
                if (!Array.isArray(message.items))
                    return "items: array expected";
                for (var i = 0; i < message.items.length; ++i) {
                    var error = $root.pbCsms.RepairOrderItem.verify(message.items[i]);
                    if (error)
                        return "items." + error;
                }
            }
            return null;
        };

        /**
         * Creates an UpdateRepairOrderItemsArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.UpdateRepairOrderItemsArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.UpdateRepairOrderItemsArgs} UpdateRepairOrderItemsArgs
         */
        UpdateRepairOrderItemsArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.UpdateRepairOrderItemsArgs)
                return object;
            var message = new $root.pbCsms.UpdateRepairOrderItemsArgs();
            if (object.repairOrderId != null)
                if ($util.Long)
                    (message.repairOrderId = $util.Long.fromValue(object.repairOrderId)).unsigned = false;
                else if (typeof object.repairOrderId === "string")
                    message.repairOrderId = parseInt(object.repairOrderId, 10);
                else if (typeof object.repairOrderId === "number")
                    message.repairOrderId = object.repairOrderId;
                else if (typeof object.repairOrderId === "object")
                    message.repairOrderId = new $util.LongBits(object.repairOrderId.low >>> 0, object.repairOrderId.high >>> 0).toNumber();
            if (object.items) {
                if (!Array.isArray(object.items))
                    throw TypeError(".pbCsms.UpdateRepairOrderItemsArgs.items: array expected");
                message.items = [];
                for (var i = 0; i < object.items.length; ++i) {
                    if (typeof object.items[i] !== "object")
                        throw TypeError(".pbCsms.UpdateRepairOrderItemsArgs.items: object expected");
                    message.items[i] = $root.pbCsms.RepairOrderItem.fromObject(object.items[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from an UpdateRepairOrderItemsArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.UpdateRepairOrderItemsArgs
         * @static
         * @param {pbCsms.UpdateRepairOrderItemsArgs} message UpdateRepairOrderItemsArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UpdateRepairOrderItemsArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.items = [];
            if (options.defaults)
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.repairOrderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.repairOrderId = options.longs === String ? "0" : 0;
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (typeof message.repairOrderId === "number")
                    object.repairOrderId = options.longs === String ? String(message.repairOrderId) : message.repairOrderId;
                else
                    object.repairOrderId = options.longs === String ? $util.Long.prototype.toString.call(message.repairOrderId) : options.longs === Number ? new $util.LongBits(message.repairOrderId.low >>> 0, message.repairOrderId.high >>> 0).toNumber() : message.repairOrderId;
            if (message.items && message.items.length) {
                object.items = [];
                for (var j = 0; j < message.items.length; ++j)
                    object.items[j] = $root.pbCsms.RepairOrderItem.toObject(message.items[j], options);
            }
            return object;
        };

        /**
         * Converts this UpdateRepairOrderItemsArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.UpdateRepairOrderItemsArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UpdateRepairOrderItemsArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UpdateRepairOrderItemsArgs
         * @function getTypeUrl
         * @memberof pbCsms.UpdateRepairOrderItemsArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UpdateRepairOrderItemsArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.UpdateRepairOrderItemsArgs";
        };

        return UpdateRepairOrderItemsArgs;
    })();

    pbCsms.UpdateRepairOrderCustomerArgs = (function() {

        /**
         * Properties of an UpdateRepairOrderCustomerArgs.
         * @memberof pbCsms
         * @interface IUpdateRepairOrderCustomerArgs
         * @property {number|Long|null} [repairOrderId] UpdateRepairOrderCustomerArgs repairOrderId
         * @property {number|Long|null} [customerId] UpdateRepairOrderCustomerArgs customerId
         * @property {string|null} [customerName] UpdateRepairOrderCustomerArgs customerName
         * @property {string|null} [customerPhone] UpdateRepairOrderCustomerArgs customerPhone
         */

        /**
         * Constructs a new UpdateRepairOrderCustomerArgs.
         * @memberof pbCsms
         * @classdesc Represents an UpdateRepairOrderCustomerArgs.
         * @implements IUpdateRepairOrderCustomerArgs
         * @constructor
         * @param {pbCsms.IUpdateRepairOrderCustomerArgs=} [properties] Properties to set
         */
        function UpdateRepairOrderCustomerArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UpdateRepairOrderCustomerArgs repairOrderId.
         * @member {number|Long} repairOrderId
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @instance
         */
        UpdateRepairOrderCustomerArgs.prototype.repairOrderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UpdateRepairOrderCustomerArgs customerId.
         * @member {number|Long} customerId
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @instance
         */
        UpdateRepairOrderCustomerArgs.prototype.customerId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UpdateRepairOrderCustomerArgs customerName.
         * @member {string} customerName
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @instance
         */
        UpdateRepairOrderCustomerArgs.prototype.customerName = "";

        /**
         * UpdateRepairOrderCustomerArgs customerPhone.
         * @member {string} customerPhone
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @instance
         */
        UpdateRepairOrderCustomerArgs.prototype.customerPhone = "";

        /**
         * Creates a new UpdateRepairOrderCustomerArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @static
         * @param {pbCsms.IUpdateRepairOrderCustomerArgs=} [properties] Properties to set
         * @returns {pbCsms.UpdateRepairOrderCustomerArgs} UpdateRepairOrderCustomerArgs instance
         */
        UpdateRepairOrderCustomerArgs.create = function create(properties) {
            return new UpdateRepairOrderCustomerArgs(properties);
        };

        /**
         * Encodes the specified UpdateRepairOrderCustomerArgs message. Does not implicitly {@link pbCsms.UpdateRepairOrderCustomerArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @static
         * @param {pbCsms.IUpdateRepairOrderCustomerArgs} message UpdateRepairOrderCustomerArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateRepairOrderCustomerArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.repairOrderId != null && Object.hasOwnProperty.call(message, "repairOrderId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.repairOrderId);
            if (message.customerId != null && Object.hasOwnProperty.call(message, "customerId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.customerId);
            if (message.customerName != null && Object.hasOwnProperty.call(message, "customerName"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.customerName);
            if (message.customerPhone != null && Object.hasOwnProperty.call(message, "customerPhone"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.customerPhone);
            return writer;
        };

        /**
         * Encodes the specified UpdateRepairOrderCustomerArgs message, length delimited. Does not implicitly {@link pbCsms.UpdateRepairOrderCustomerArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @static
         * @param {pbCsms.IUpdateRepairOrderCustomerArgs} message UpdateRepairOrderCustomerArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateRepairOrderCustomerArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UpdateRepairOrderCustomerArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.UpdateRepairOrderCustomerArgs} UpdateRepairOrderCustomerArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateRepairOrderCustomerArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.UpdateRepairOrderCustomerArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.repairOrderId = reader.int64();
                        break;
                    }
                case 2: {
                        message.customerId = reader.int64();
                        break;
                    }
                case 3: {
                        message.customerName = reader.string();
                        break;
                    }
                case 4: {
                        message.customerPhone = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UpdateRepairOrderCustomerArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.UpdateRepairOrderCustomerArgs} UpdateRepairOrderCustomerArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateRepairOrderCustomerArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UpdateRepairOrderCustomerArgs message.
         * @function verify
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UpdateRepairOrderCustomerArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (!$util.isInteger(message.repairOrderId) && !(message.repairOrderId && $util.isInteger(message.repairOrderId.low) && $util.isInteger(message.repairOrderId.high)))
                    return "repairOrderId: integer|Long expected";
            if (message.customerId != null && message.hasOwnProperty("customerId"))
                if (!$util.isInteger(message.customerId) && !(message.customerId && $util.isInteger(message.customerId.low) && $util.isInteger(message.customerId.high)))
                    return "customerId: integer|Long expected";
            if (message.customerName != null && message.hasOwnProperty("customerName"))
                if (!$util.isString(message.customerName))
                    return "customerName: string expected";
            if (message.customerPhone != null && message.hasOwnProperty("customerPhone"))
                if (!$util.isString(message.customerPhone))
                    return "customerPhone: string expected";
            return null;
        };

        /**
         * Creates an UpdateRepairOrderCustomerArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.UpdateRepairOrderCustomerArgs} UpdateRepairOrderCustomerArgs
         */
        UpdateRepairOrderCustomerArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.UpdateRepairOrderCustomerArgs)
                return object;
            var message = new $root.pbCsms.UpdateRepairOrderCustomerArgs();
            if (object.repairOrderId != null)
                if ($util.Long)
                    (message.repairOrderId = $util.Long.fromValue(object.repairOrderId)).unsigned = false;
                else if (typeof object.repairOrderId === "string")
                    message.repairOrderId = parseInt(object.repairOrderId, 10);
                else if (typeof object.repairOrderId === "number")
                    message.repairOrderId = object.repairOrderId;
                else if (typeof object.repairOrderId === "object")
                    message.repairOrderId = new $util.LongBits(object.repairOrderId.low >>> 0, object.repairOrderId.high >>> 0).toNumber();
            if (object.customerId != null)
                if ($util.Long)
                    (message.customerId = $util.Long.fromValue(object.customerId)).unsigned = false;
                else if (typeof object.customerId === "string")
                    message.customerId = parseInt(object.customerId, 10);
                else if (typeof object.customerId === "number")
                    message.customerId = object.customerId;
                else if (typeof object.customerId === "object")
                    message.customerId = new $util.LongBits(object.customerId.low >>> 0, object.customerId.high >>> 0).toNumber();
            if (object.customerName != null)
                message.customerName = String(object.customerName);
            if (object.customerPhone != null)
                message.customerPhone = String(object.customerPhone);
            return message;
        };

        /**
         * Creates a plain object from an UpdateRepairOrderCustomerArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @static
         * @param {pbCsms.UpdateRepairOrderCustomerArgs} message UpdateRepairOrderCustomerArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UpdateRepairOrderCustomerArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.repairOrderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.repairOrderId = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.customerId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.customerId = options.longs === String ? "0" : 0;
                object.customerName = "";
                object.customerPhone = "";
            }
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (typeof message.repairOrderId === "number")
                    object.repairOrderId = options.longs === String ? String(message.repairOrderId) : message.repairOrderId;
                else
                    object.repairOrderId = options.longs === String ? $util.Long.prototype.toString.call(message.repairOrderId) : options.longs === Number ? new $util.LongBits(message.repairOrderId.low >>> 0, message.repairOrderId.high >>> 0).toNumber() : message.repairOrderId;
            if (message.customerId != null && message.hasOwnProperty("customerId"))
                if (typeof message.customerId === "number")
                    object.customerId = options.longs === String ? String(message.customerId) : message.customerId;
                else
                    object.customerId = options.longs === String ? $util.Long.prototype.toString.call(message.customerId) : options.longs === Number ? new $util.LongBits(message.customerId.low >>> 0, message.customerId.high >>> 0).toNumber() : message.customerId;
            if (message.customerName != null && message.hasOwnProperty("customerName"))
                object.customerName = message.customerName;
            if (message.customerPhone != null && message.hasOwnProperty("customerPhone"))
                object.customerPhone = message.customerPhone;
            return object;
        };

        /**
         * Converts this UpdateRepairOrderCustomerArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UpdateRepairOrderCustomerArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UpdateRepairOrderCustomerArgs
         * @function getTypeUrl
         * @memberof pbCsms.UpdateRepairOrderCustomerArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UpdateRepairOrderCustomerArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.UpdateRepairOrderCustomerArgs";
        };

        return UpdateRepairOrderCustomerArgs;
    })();

    pbCsms.AcceptRepairOrderArgs = (function() {

        /**
         * Properties of an AcceptRepairOrderArgs.
         * @memberof pbCsms
         * @interface IAcceptRepairOrderArgs
         * @property {number|Long|null} [id] AcceptRepairOrderArgs id
         * @property {string|null} [technician] AcceptRepairOrderArgs technician
         * @property {string|null} [technicianPhone] AcceptRepairOrderArgs technicianPhone
         * @property {string|null} [remark] AcceptRepairOrderArgs remark
         */

        /**
         * Constructs a new AcceptRepairOrderArgs.
         * @memberof pbCsms
         * @classdesc Represents an AcceptRepairOrderArgs.
         * @implements IAcceptRepairOrderArgs
         * @constructor
         * @param {pbCsms.IAcceptRepairOrderArgs=} [properties] Properties to set
         */
        function AcceptRepairOrderArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * AcceptRepairOrderArgs id.
         * @member {number|Long} id
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @instance
         */
        AcceptRepairOrderArgs.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * AcceptRepairOrderArgs technician.
         * @member {string} technician
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @instance
         */
        AcceptRepairOrderArgs.prototype.technician = "";

        /**
         * AcceptRepairOrderArgs technicianPhone.
         * @member {string} technicianPhone
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @instance
         */
        AcceptRepairOrderArgs.prototype.technicianPhone = "";

        /**
         * AcceptRepairOrderArgs remark.
         * @member {string} remark
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @instance
         */
        AcceptRepairOrderArgs.prototype.remark = "";

        /**
         * Creates a new AcceptRepairOrderArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @static
         * @param {pbCsms.IAcceptRepairOrderArgs=} [properties] Properties to set
         * @returns {pbCsms.AcceptRepairOrderArgs} AcceptRepairOrderArgs instance
         */
        AcceptRepairOrderArgs.create = function create(properties) {
            return new AcceptRepairOrderArgs(properties);
        };

        /**
         * Encodes the specified AcceptRepairOrderArgs message. Does not implicitly {@link pbCsms.AcceptRepairOrderArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @static
         * @param {pbCsms.IAcceptRepairOrderArgs} message AcceptRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AcceptRepairOrderArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.technician != null && Object.hasOwnProperty.call(message, "technician"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.technician);
            if (message.technicianPhone != null && Object.hasOwnProperty.call(message, "technicianPhone"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.technicianPhone);
            if (message.remark != null && Object.hasOwnProperty.call(message, "remark"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.remark);
            return writer;
        };

        /**
         * Encodes the specified AcceptRepairOrderArgs message, length delimited. Does not implicitly {@link pbCsms.AcceptRepairOrderArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @static
         * @param {pbCsms.IAcceptRepairOrderArgs} message AcceptRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AcceptRepairOrderArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an AcceptRepairOrderArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.AcceptRepairOrderArgs} AcceptRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AcceptRepairOrderArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.AcceptRepairOrderArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.technician = reader.string();
                        break;
                    }
                case 3: {
                        message.technicianPhone = reader.string();
                        break;
                    }
                case 4: {
                        message.remark = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an AcceptRepairOrderArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.AcceptRepairOrderArgs} AcceptRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AcceptRepairOrderArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an AcceptRepairOrderArgs message.
         * @function verify
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        AcceptRepairOrderArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.technician != null && message.hasOwnProperty("technician"))
                if (!$util.isString(message.technician))
                    return "technician: string expected";
            if (message.technicianPhone != null && message.hasOwnProperty("technicianPhone"))
                if (!$util.isString(message.technicianPhone))
                    return "technicianPhone: string expected";
            if (message.remark != null && message.hasOwnProperty("remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            return null;
        };

        /**
         * Creates an AcceptRepairOrderArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.AcceptRepairOrderArgs} AcceptRepairOrderArgs
         */
        AcceptRepairOrderArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.AcceptRepairOrderArgs)
                return object;
            var message = new $root.pbCsms.AcceptRepairOrderArgs();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.technician != null)
                message.technician = String(object.technician);
            if (object.technicianPhone != null)
                message.technicianPhone = String(object.technicianPhone);
            if (object.remark != null)
                message.remark = String(object.remark);
            return message;
        };

        /**
         * Creates a plain object from an AcceptRepairOrderArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @static
         * @param {pbCsms.AcceptRepairOrderArgs} message AcceptRepairOrderArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        AcceptRepairOrderArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.technician = "";
                object.technicianPhone = "";
                object.remark = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.technician != null && message.hasOwnProperty("technician"))
                object.technician = message.technician;
            if (message.technicianPhone != null && message.hasOwnProperty("technicianPhone"))
                object.technicianPhone = message.technicianPhone;
            if (message.remark != null && message.hasOwnProperty("remark"))
                object.remark = message.remark;
            return object;
        };

        /**
         * Converts this AcceptRepairOrderArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        AcceptRepairOrderArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for AcceptRepairOrderArgs
         * @function getTypeUrl
         * @memberof pbCsms.AcceptRepairOrderArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        AcceptRepairOrderArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.AcceptRepairOrderArgs";
        };

        return AcceptRepairOrderArgs;
    })();

    pbCsms.AssignRepairOrderArgs = (function() {

        /**
         * Properties of an AssignRepairOrderArgs.
         * @memberof pbCsms
         * @interface IAssignRepairOrderArgs
         * @property {number|Long|null} [id] AssignRepairOrderArgs id
         * @property {string|null} [technician] AssignRepairOrderArgs technician
         * @property {string|null} [remark] AssignRepairOrderArgs remark
         */

        /**
         * Constructs a new AssignRepairOrderArgs.
         * @memberof pbCsms
         * @classdesc Represents an AssignRepairOrderArgs.
         * @implements IAssignRepairOrderArgs
         * @constructor
         * @param {pbCsms.IAssignRepairOrderArgs=} [properties] Properties to set
         */
        function AssignRepairOrderArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * AssignRepairOrderArgs id.
         * @member {number|Long} id
         * @memberof pbCsms.AssignRepairOrderArgs
         * @instance
         */
        AssignRepairOrderArgs.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * AssignRepairOrderArgs technician.
         * @member {string} technician
         * @memberof pbCsms.AssignRepairOrderArgs
         * @instance
         */
        AssignRepairOrderArgs.prototype.technician = "";

        /**
         * AssignRepairOrderArgs remark.
         * @member {string} remark
         * @memberof pbCsms.AssignRepairOrderArgs
         * @instance
         */
        AssignRepairOrderArgs.prototype.remark = "";

        /**
         * Creates a new AssignRepairOrderArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.AssignRepairOrderArgs
         * @static
         * @param {pbCsms.IAssignRepairOrderArgs=} [properties] Properties to set
         * @returns {pbCsms.AssignRepairOrderArgs} AssignRepairOrderArgs instance
         */
        AssignRepairOrderArgs.create = function create(properties) {
            return new AssignRepairOrderArgs(properties);
        };

        /**
         * Encodes the specified AssignRepairOrderArgs message. Does not implicitly {@link pbCsms.AssignRepairOrderArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.AssignRepairOrderArgs
         * @static
         * @param {pbCsms.IAssignRepairOrderArgs} message AssignRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AssignRepairOrderArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.technician != null && Object.hasOwnProperty.call(message, "technician"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.technician);
            if (message.remark != null && Object.hasOwnProperty.call(message, "remark"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.remark);
            return writer;
        };

        /**
         * Encodes the specified AssignRepairOrderArgs message, length delimited. Does not implicitly {@link pbCsms.AssignRepairOrderArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.AssignRepairOrderArgs
         * @static
         * @param {pbCsms.IAssignRepairOrderArgs} message AssignRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AssignRepairOrderArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an AssignRepairOrderArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.AssignRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.AssignRepairOrderArgs} AssignRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AssignRepairOrderArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.AssignRepairOrderArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.technician = reader.string();
                        break;
                    }
                case 3: {
                        message.remark = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an AssignRepairOrderArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.AssignRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.AssignRepairOrderArgs} AssignRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AssignRepairOrderArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an AssignRepairOrderArgs message.
         * @function verify
         * @memberof pbCsms.AssignRepairOrderArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        AssignRepairOrderArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.technician != null && message.hasOwnProperty("technician"))
                if (!$util.isString(message.technician))
                    return "technician: string expected";
            if (message.remark != null && message.hasOwnProperty("remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            return null;
        };

        /**
         * Creates an AssignRepairOrderArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.AssignRepairOrderArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.AssignRepairOrderArgs} AssignRepairOrderArgs
         */
        AssignRepairOrderArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.AssignRepairOrderArgs)
                return object;
            var message = new $root.pbCsms.AssignRepairOrderArgs();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.technician != null)
                message.technician = String(object.technician);
            if (object.remark != null)
                message.remark = String(object.remark);
            return message;
        };

        /**
         * Creates a plain object from an AssignRepairOrderArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.AssignRepairOrderArgs
         * @static
         * @param {pbCsms.AssignRepairOrderArgs} message AssignRepairOrderArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        AssignRepairOrderArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.technician = "";
                object.remark = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.technician != null && message.hasOwnProperty("technician"))
                object.technician = message.technician;
            if (message.remark != null && message.hasOwnProperty("remark"))
                object.remark = message.remark;
            return object;
        };

        /**
         * Converts this AssignRepairOrderArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.AssignRepairOrderArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        AssignRepairOrderArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for AssignRepairOrderArgs
         * @function getTypeUrl
         * @memberof pbCsms.AssignRepairOrderArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        AssignRepairOrderArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.AssignRepairOrderArgs";
        };

        return AssignRepairOrderArgs;
    })();

    pbCsms.CompleteRepairOrderArgs = (function() {

        /**
         * Properties of a CompleteRepairOrderArgs.
         * @memberof pbCsms
         * @interface ICompleteRepairOrderArgs
         * @property {number|Long|null} [id] CompleteRepairOrderArgs id
         * @property {string|null} [solution] CompleteRepairOrderArgs solution
         * @property {string|null} [images] CompleteRepairOrderArgs images
         * @property {string|null} [remark] CompleteRepairOrderArgs remark
         */

        /**
         * Constructs a new CompleteRepairOrderArgs.
         * @memberof pbCsms
         * @classdesc Represents a CompleteRepairOrderArgs.
         * @implements ICompleteRepairOrderArgs
         * @constructor
         * @param {pbCsms.ICompleteRepairOrderArgs=} [properties] Properties to set
         */
        function CompleteRepairOrderArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CompleteRepairOrderArgs id.
         * @member {number|Long} id
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @instance
         */
        CompleteRepairOrderArgs.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * CompleteRepairOrderArgs solution.
         * @member {string} solution
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @instance
         */
        CompleteRepairOrderArgs.prototype.solution = "";

        /**
         * CompleteRepairOrderArgs images.
         * @member {string} images
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @instance
         */
        CompleteRepairOrderArgs.prototype.images = "";

        /**
         * CompleteRepairOrderArgs remark.
         * @member {string} remark
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @instance
         */
        CompleteRepairOrderArgs.prototype.remark = "";

        /**
         * Creates a new CompleteRepairOrderArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @static
         * @param {pbCsms.ICompleteRepairOrderArgs=} [properties] Properties to set
         * @returns {pbCsms.CompleteRepairOrderArgs} CompleteRepairOrderArgs instance
         */
        CompleteRepairOrderArgs.create = function create(properties) {
            return new CompleteRepairOrderArgs(properties);
        };

        /**
         * Encodes the specified CompleteRepairOrderArgs message. Does not implicitly {@link pbCsms.CompleteRepairOrderArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @static
         * @param {pbCsms.ICompleteRepairOrderArgs} message CompleteRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CompleteRepairOrderArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.solution != null && Object.hasOwnProperty.call(message, "solution"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.solution);
            if (message.images != null && Object.hasOwnProperty.call(message, "images"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.images);
            if (message.remark != null && Object.hasOwnProperty.call(message, "remark"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.remark);
            return writer;
        };

        /**
         * Encodes the specified CompleteRepairOrderArgs message, length delimited. Does not implicitly {@link pbCsms.CompleteRepairOrderArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @static
         * @param {pbCsms.ICompleteRepairOrderArgs} message CompleteRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CompleteRepairOrderArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CompleteRepairOrderArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.CompleteRepairOrderArgs} CompleteRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CompleteRepairOrderArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.CompleteRepairOrderArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.solution = reader.string();
                        break;
                    }
                case 3: {
                        message.images = reader.string();
                        break;
                    }
                case 4: {
                        message.remark = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CompleteRepairOrderArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.CompleteRepairOrderArgs} CompleteRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CompleteRepairOrderArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CompleteRepairOrderArgs message.
         * @function verify
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CompleteRepairOrderArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.solution != null && message.hasOwnProperty("solution"))
                if (!$util.isString(message.solution))
                    return "solution: string expected";
            if (message.images != null && message.hasOwnProperty("images"))
                if (!$util.isString(message.images))
                    return "images: string expected";
            if (message.remark != null && message.hasOwnProperty("remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            return null;
        };

        /**
         * Creates a CompleteRepairOrderArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.CompleteRepairOrderArgs} CompleteRepairOrderArgs
         */
        CompleteRepairOrderArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.CompleteRepairOrderArgs)
                return object;
            var message = new $root.pbCsms.CompleteRepairOrderArgs();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.solution != null)
                message.solution = String(object.solution);
            if (object.images != null)
                message.images = String(object.images);
            if (object.remark != null)
                message.remark = String(object.remark);
            return message;
        };

        /**
         * Creates a plain object from a CompleteRepairOrderArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @static
         * @param {pbCsms.CompleteRepairOrderArgs} message CompleteRepairOrderArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CompleteRepairOrderArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.solution = "";
                object.images = "";
                object.remark = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.solution != null && message.hasOwnProperty("solution"))
                object.solution = message.solution;
            if (message.images != null && message.hasOwnProperty("images"))
                object.images = message.images;
            if (message.remark != null && message.hasOwnProperty("remark"))
                object.remark = message.remark;
            return object;
        };

        /**
         * Converts this CompleteRepairOrderArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CompleteRepairOrderArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CompleteRepairOrderArgs
         * @function getTypeUrl
         * @memberof pbCsms.CompleteRepairOrderArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CompleteRepairOrderArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.CompleteRepairOrderArgs";
        };

        return CompleteRepairOrderArgs;
    })();

    pbCsms.FindRepairRecordArgs = (function() {

        /**
         * Properties of a FindRepairRecordArgs.
         * @memberof pbCsms
         * @interface IFindRepairRecordArgs
         * @property {number|Long|null} [repairOrderId] FindRepairRecordArgs repairOrderId
         * @property {number|null} [page] FindRepairRecordArgs page
         * @property {number|null} [pageSize] FindRepairRecordArgs pageSize
         */

        /**
         * Constructs a new FindRepairRecordArgs.
         * @memberof pbCsms
         * @classdesc Represents a FindRepairRecordArgs.
         * @implements IFindRepairRecordArgs
         * @constructor
         * @param {pbCsms.IFindRepairRecordArgs=} [properties] Properties to set
         */
        function FindRepairRecordArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindRepairRecordArgs repairOrderId.
         * @member {number|Long} repairOrderId
         * @memberof pbCsms.FindRepairRecordArgs
         * @instance
         */
        FindRepairRecordArgs.prototype.repairOrderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * FindRepairRecordArgs page.
         * @member {number} page
         * @memberof pbCsms.FindRepairRecordArgs
         * @instance
         */
        FindRepairRecordArgs.prototype.page = 0;

        /**
         * FindRepairRecordArgs pageSize.
         * @member {number} pageSize
         * @memberof pbCsms.FindRepairRecordArgs
         * @instance
         */
        FindRepairRecordArgs.prototype.pageSize = 0;

        /**
         * Creates a new FindRepairRecordArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindRepairRecordArgs
         * @static
         * @param {pbCsms.IFindRepairRecordArgs=} [properties] Properties to set
         * @returns {pbCsms.FindRepairRecordArgs} FindRepairRecordArgs instance
         */
        FindRepairRecordArgs.create = function create(properties) {
            return new FindRepairRecordArgs(properties);
        };

        /**
         * Encodes the specified FindRepairRecordArgs message. Does not implicitly {@link pbCsms.FindRepairRecordArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindRepairRecordArgs
         * @static
         * @param {pbCsms.IFindRepairRecordArgs} message FindRepairRecordArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairRecordArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.repairOrderId != null && Object.hasOwnProperty.call(message, "repairOrderId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.repairOrderId);
            if (message.page != null && Object.hasOwnProperty.call(message, "page"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.page);
            if (message.pageSize != null && Object.hasOwnProperty.call(message, "pageSize"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.pageSize);
            return writer;
        };

        /**
         * Encodes the specified FindRepairRecordArgs message, length delimited. Does not implicitly {@link pbCsms.FindRepairRecordArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindRepairRecordArgs
         * @static
         * @param {pbCsms.IFindRepairRecordArgs} message FindRepairRecordArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairRecordArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindRepairRecordArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindRepairRecordArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindRepairRecordArgs} FindRepairRecordArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairRecordArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindRepairRecordArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.repairOrderId = reader.int64();
                        break;
                    }
                case 2: {
                        message.page = reader.int32();
                        break;
                    }
                case 3: {
                        message.pageSize = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindRepairRecordArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindRepairRecordArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindRepairRecordArgs} FindRepairRecordArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairRecordArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindRepairRecordArgs message.
         * @function verify
         * @memberof pbCsms.FindRepairRecordArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindRepairRecordArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (!$util.isInteger(message.repairOrderId) && !(message.repairOrderId && $util.isInteger(message.repairOrderId.low) && $util.isInteger(message.repairOrderId.high)))
                    return "repairOrderId: integer|Long expected";
            if (message.page != null && message.hasOwnProperty("page"))
                if (!$util.isInteger(message.page))
                    return "page: integer expected";
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                if (!$util.isInteger(message.pageSize))
                    return "pageSize: integer expected";
            return null;
        };

        /**
         * Creates a FindRepairRecordArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindRepairRecordArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindRepairRecordArgs} FindRepairRecordArgs
         */
        FindRepairRecordArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindRepairRecordArgs)
                return object;
            var message = new $root.pbCsms.FindRepairRecordArgs();
            if (object.repairOrderId != null)
                if ($util.Long)
                    (message.repairOrderId = $util.Long.fromValue(object.repairOrderId)).unsigned = false;
                else if (typeof object.repairOrderId === "string")
                    message.repairOrderId = parseInt(object.repairOrderId, 10);
                else if (typeof object.repairOrderId === "number")
                    message.repairOrderId = object.repairOrderId;
                else if (typeof object.repairOrderId === "object")
                    message.repairOrderId = new $util.LongBits(object.repairOrderId.low >>> 0, object.repairOrderId.high >>> 0).toNumber();
            if (object.page != null)
                message.page = object.page | 0;
            if (object.pageSize != null)
                message.pageSize = object.pageSize | 0;
            return message;
        };

        /**
         * Creates a plain object from a FindRepairRecordArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindRepairRecordArgs
         * @static
         * @param {pbCsms.FindRepairRecordArgs} message FindRepairRecordArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindRepairRecordArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.repairOrderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.repairOrderId = options.longs === String ? "0" : 0;
                object.page = 0;
                object.pageSize = 0;
            }
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (typeof message.repairOrderId === "number")
                    object.repairOrderId = options.longs === String ? String(message.repairOrderId) : message.repairOrderId;
                else
                    object.repairOrderId = options.longs === String ? $util.Long.prototype.toString.call(message.repairOrderId) : options.longs === Number ? new $util.LongBits(message.repairOrderId.low >>> 0, message.repairOrderId.high >>> 0).toNumber() : message.repairOrderId;
            if (message.page != null && message.hasOwnProperty("page"))
                object.page = message.page;
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                object.pageSize = message.pageSize;
            return object;
        };

        /**
         * Converts this FindRepairRecordArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.FindRepairRecordArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindRepairRecordArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindRepairRecordArgs
         * @function getTypeUrl
         * @memberof pbCsms.FindRepairRecordArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindRepairRecordArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindRepairRecordArgs";
        };

        return FindRepairRecordArgs;
    })();

    pbCsms.FindRepairRecordReply = (function() {

        /**
         * Properties of a FindRepairRecordReply.
         * @memberof pbCsms
         * @interface IFindRepairRecordReply
         * @property {pbcommon.EnumCode|null} [code] FindRepairRecordReply code
         * @property {string|null} [msg] FindRepairRecordReply msg
         * @property {Array.<pbCsms.IRepairRecord>|null} [data] FindRepairRecordReply data
         * @property {number|null} [total] FindRepairRecordReply total
         */

        /**
         * Constructs a new FindRepairRecordReply.
         * @memberof pbCsms
         * @classdesc Represents a FindRepairRecordReply.
         * @implements IFindRepairRecordReply
         * @constructor
         * @param {pbCsms.IFindRepairRecordReply=} [properties] Properties to set
         */
        function FindRepairRecordReply(properties) {
            this.data = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindRepairRecordReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbCsms.FindRepairRecordReply
         * @instance
         */
        FindRepairRecordReply.prototype.code = 0;

        /**
         * FindRepairRecordReply msg.
         * @member {string} msg
         * @memberof pbCsms.FindRepairRecordReply
         * @instance
         */
        FindRepairRecordReply.prototype.msg = "";

        /**
         * FindRepairRecordReply data.
         * @member {Array.<pbCsms.IRepairRecord>} data
         * @memberof pbCsms.FindRepairRecordReply
         * @instance
         */
        FindRepairRecordReply.prototype.data = $util.emptyArray;

        /**
         * FindRepairRecordReply total.
         * @member {number} total
         * @memberof pbCsms.FindRepairRecordReply
         * @instance
         */
        FindRepairRecordReply.prototype.total = 0;

        /**
         * Creates a new FindRepairRecordReply instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindRepairRecordReply
         * @static
         * @param {pbCsms.IFindRepairRecordReply=} [properties] Properties to set
         * @returns {pbCsms.FindRepairRecordReply} FindRepairRecordReply instance
         */
        FindRepairRecordReply.create = function create(properties) {
            return new FindRepairRecordReply(properties);
        };

        /**
         * Encodes the specified FindRepairRecordReply message. Does not implicitly {@link pbCsms.FindRepairRecordReply.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindRepairRecordReply
         * @static
         * @param {pbCsms.IFindRepairRecordReply} message FindRepairRecordReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairRecordReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && message.data.length)
                for (var i = 0; i < message.data.length; ++i)
                    $root.pbCsms.RepairRecord.encode(message.data[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.total != null && Object.hasOwnProperty.call(message, "total"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.total);
            return writer;
        };

        /**
         * Encodes the specified FindRepairRecordReply message, length delimited. Does not implicitly {@link pbCsms.FindRepairRecordReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindRepairRecordReply
         * @static
         * @param {pbCsms.IFindRepairRecordReply} message FindRepairRecordReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairRecordReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindRepairRecordReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindRepairRecordReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindRepairRecordReply} FindRepairRecordReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairRecordReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindRepairRecordReply();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.msg = reader.string();
                        break;
                    }
                case 3: {
                        if (!(message.data && message.data.length))
                            message.data = [];
                        message.data.push($root.pbCsms.RepairRecord.decode(reader, reader.uint32()));
                        break;
                    }
                case 4: {
                        message.total = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindRepairRecordReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindRepairRecordReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindRepairRecordReply} FindRepairRecordReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairRecordReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindRepairRecordReply message.
         * @function verify
         * @memberof pbCsms.FindRepairRecordReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindRepairRecordReply.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.code != null && message.hasOwnProperty("code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 200:
                case 403:
                case 500:
                case 501:
                case 502:
                case 503:
                case 504:
                case 505:
                case 511:
                case 1001:
                case 1002:
                case 1003:
                case 1004:
                case 2002:
                case 2003:
                case 2004:
                case 2005:
                case 2006:
                case 2007:
                case 2008:
                case 2009:
                case 2010:
                case 2011:
                case 2012:
                case 2013:
                case 2014:
                case 2015:
                case 3001:
                case 3002:
                case 3003:
                case 5001:
                case 5002:
                case 10001:
                case 10002:
                case 20001:
                case 20002:
                case 20003:
                    break;
                }
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.data != null && message.hasOwnProperty("data")) {
                if (!Array.isArray(message.data))
                    return "data: array expected";
                for (var i = 0; i < message.data.length; ++i) {
                    var error = $root.pbCsms.RepairRecord.verify(message.data[i]);
                    if (error)
                        return "data." + error;
                }
            }
            if (message.total != null && message.hasOwnProperty("total"))
                if (!$util.isInteger(message.total))
                    return "total: integer expected";
            return null;
        };

        /**
         * Creates a FindRepairRecordReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindRepairRecordReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindRepairRecordReply} FindRepairRecordReply
         */
        FindRepairRecordReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindRepairRecordReply)
                return object;
            var message = new $root.pbCsms.FindRepairRecordReply();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "None":
            case 0:
                message.code = 0;
                break;
            case "Success":
            case 200:
                message.code = 200;
                break;
            case "Forbidden":
            case 403:
                message.code = 403;
                break;
            case "Fail":
            case 500:
                message.code = 500;
                break;
            case "Unknown":
            case 501:
                message.code = 501;
                break;
            case "Internal":
            case 502:
                message.code = 502;
                break;
            case "Invalid":
            case 503:
                message.code = 503;
                break;
            case "InvalidParam":
            case 504:
                message.code = 504;
                break;
            case "ParamError":
            case 505:
                message.code = 505;
                break;
            case "TooManyRequests":
            case 511:
                message.code = 511;
                break;
            case "FindError":
            case 1001:
                message.code = 1001;
                break;
            case "CreateError":
            case 1002:
                message.code = 1002;
                break;
            case "DeleteError":
            case 1003:
                message.code = 1003;
                break;
            case "UpdateError":
            case 1004:
                message.code = 1004;
                break;
            case "InvalidToken":
            case 2002:
                message.code = 2002;
                break;
            case "InvalidSign":
            case 2003:
                message.code = 2003;
                break;
            case "NotLogin":
            case 2004:
                message.code = 2004;
                break;
            case "LoginTimeout":
            case 2005:
                message.code = 2005;
                break;
            case "LoginError":
            case 2006:
                message.code = 2006;
                break;
            case "LoginForbidden":
            case 2007:
                message.code = 2007;
                break;
            case "LoginExpired":
            case 2008:
                message.code = 2008;
                break;
            case "LoginInvalid":
            case 2009:
                message.code = 2009;
                break;
            case "LoginInvalidPassword":
            case 2010:
                message.code = 2010;
                break;
            case "LoginInvalidUsername":
            case 2011:
                message.code = 2011;
                break;
            case "LoginInvalidEmail":
            case 2012:
                message.code = 2012;
                break;
            case "LoginInvalidPhone":
            case 2013:
                message.code = 2013;
                break;
            case "LoginInvalidUsernameOrEmail":
            case 2014:
                message.code = 2014;
                break;
            case "LoginSocketRepeat":
            case 2015:
                message.code = 2015;
                break;
            case "RoleIsNotExist":
            case 3001:
                message.code = 3001;
                break;
            case "UserIsExist":
            case 3002:
                message.code = 3002;
                break;
            case "UserIsBan":
            case 3003:
                message.code = 3003;
                break;
            case "TalkIsBan":
            case 5001:
                message.code = 5001;
                break;
            case "EnterRoomErr":
            case 5002:
                message.code = 5002;
                break;
            case "HalaChatNeedBuy":
            case 10001:
                message.code = 10001;
                break;
            case "HalaPriceOutRange":
            case 10002:
                message.code = 10002;
                break;
            case "GamePhaseNotMatch":
            case 20001:
                message.code = 20001;
                break;
            case "GameNotStarted":
            case 20002:
                message.code = 20002;
                break;
            case "InsufficientBalance":
            case 20003:
                message.code = 20003;
                break;
            }
            if (object.msg != null)
                message.msg = String(object.msg);
            if (object.data) {
                if (!Array.isArray(object.data))
                    throw TypeError(".pbCsms.FindRepairRecordReply.data: array expected");
                message.data = [];
                for (var i = 0; i < object.data.length; ++i) {
                    if (typeof object.data[i] !== "object")
                        throw TypeError(".pbCsms.FindRepairRecordReply.data: object expected");
                    message.data[i] = $root.pbCsms.RepairRecord.fromObject(object.data[i]);
                }
            }
            if (object.total != null)
                message.total = object.total | 0;
            return message;
        };

        /**
         * Creates a plain object from a FindRepairRecordReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindRepairRecordReply
         * @static
         * @param {pbCsms.FindRepairRecordReply} message FindRepairRecordReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindRepairRecordReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.data = [];
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
                object.total = 0;
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.data && message.data.length) {
                object.data = [];
                for (var j = 0; j < message.data.length; ++j)
                    object.data[j] = $root.pbCsms.RepairRecord.toObject(message.data[j], options);
            }
            if (message.total != null && message.hasOwnProperty("total"))
                object.total = message.total;
            return object;
        };

        /**
         * Converts this FindRepairRecordReply to JSON.
         * @function toJSON
         * @memberof pbCsms.FindRepairRecordReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindRepairRecordReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindRepairRecordReply
         * @function getTypeUrl
         * @memberof pbCsms.FindRepairRecordReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindRepairRecordReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindRepairRecordReply";
        };

        return FindRepairRecordReply;
    })();

    pbCsms.UseSparePartArgs = (function() {

        /**
         * Properties of a UseSparePartArgs.
         * @memberof pbCsms
         * @interface IUseSparePartArgs
         * @property {number|Long|null} [repairOrderId] UseSparePartArgs repairOrderId
         * @property {string|null} [partSkuId] UseSparePartArgs partSkuId
         * @property {string|null} [partName] UseSparePartArgs partName
         * @property {number|null} [quantity] UseSparePartArgs quantity
         */

        /**
         * Constructs a new UseSparePartArgs.
         * @memberof pbCsms
         * @classdesc Represents a UseSparePartArgs.
         * @implements IUseSparePartArgs
         * @constructor
         * @param {pbCsms.IUseSparePartArgs=} [properties] Properties to set
         */
        function UseSparePartArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UseSparePartArgs repairOrderId.
         * @member {number|Long} repairOrderId
         * @memberof pbCsms.UseSparePartArgs
         * @instance
         */
        UseSparePartArgs.prototype.repairOrderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UseSparePartArgs partSkuId.
         * @member {string} partSkuId
         * @memberof pbCsms.UseSparePartArgs
         * @instance
         */
        UseSparePartArgs.prototype.partSkuId = "";

        /**
         * UseSparePartArgs partName.
         * @member {string} partName
         * @memberof pbCsms.UseSparePartArgs
         * @instance
         */
        UseSparePartArgs.prototype.partName = "";

        /**
         * UseSparePartArgs quantity.
         * @member {number} quantity
         * @memberof pbCsms.UseSparePartArgs
         * @instance
         */
        UseSparePartArgs.prototype.quantity = 0;

        /**
         * Creates a new UseSparePartArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.UseSparePartArgs
         * @static
         * @param {pbCsms.IUseSparePartArgs=} [properties] Properties to set
         * @returns {pbCsms.UseSparePartArgs} UseSparePartArgs instance
         */
        UseSparePartArgs.create = function create(properties) {
            return new UseSparePartArgs(properties);
        };

        /**
         * Encodes the specified UseSparePartArgs message. Does not implicitly {@link pbCsms.UseSparePartArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.UseSparePartArgs
         * @static
         * @param {pbCsms.IUseSparePartArgs} message UseSparePartArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UseSparePartArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.repairOrderId != null && Object.hasOwnProperty.call(message, "repairOrderId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.repairOrderId);
            if (message.partSkuId != null && Object.hasOwnProperty.call(message, "partSkuId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.partSkuId);
            if (message.partName != null && Object.hasOwnProperty.call(message, "partName"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.partName);
            if (message.quantity != null && Object.hasOwnProperty.call(message, "quantity"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.quantity);
            return writer;
        };

        /**
         * Encodes the specified UseSparePartArgs message, length delimited. Does not implicitly {@link pbCsms.UseSparePartArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.UseSparePartArgs
         * @static
         * @param {pbCsms.IUseSparePartArgs} message UseSparePartArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UseSparePartArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UseSparePartArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.UseSparePartArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.UseSparePartArgs} UseSparePartArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UseSparePartArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.UseSparePartArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.repairOrderId = reader.int64();
                        break;
                    }
                case 2: {
                        message.partSkuId = reader.string();
                        break;
                    }
                case 3: {
                        message.partName = reader.string();
                        break;
                    }
                case 4: {
                        message.quantity = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a UseSparePartArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.UseSparePartArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.UseSparePartArgs} UseSparePartArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UseSparePartArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UseSparePartArgs message.
         * @function verify
         * @memberof pbCsms.UseSparePartArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UseSparePartArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (!$util.isInteger(message.repairOrderId) && !(message.repairOrderId && $util.isInteger(message.repairOrderId.low) && $util.isInteger(message.repairOrderId.high)))
                    return "repairOrderId: integer|Long expected";
            if (message.partSkuId != null && message.hasOwnProperty("partSkuId"))
                if (!$util.isString(message.partSkuId))
                    return "partSkuId: string expected";
            if (message.partName != null && message.hasOwnProperty("partName"))
                if (!$util.isString(message.partName))
                    return "partName: string expected";
            if (message.quantity != null && message.hasOwnProperty("quantity"))
                if (!$util.isInteger(message.quantity))
                    return "quantity: integer expected";
            return null;
        };

        /**
         * Creates a UseSparePartArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.UseSparePartArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.UseSparePartArgs} UseSparePartArgs
         */
        UseSparePartArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.UseSparePartArgs)
                return object;
            var message = new $root.pbCsms.UseSparePartArgs();
            if (object.repairOrderId != null)
                if ($util.Long)
                    (message.repairOrderId = $util.Long.fromValue(object.repairOrderId)).unsigned = false;
                else if (typeof object.repairOrderId === "string")
                    message.repairOrderId = parseInt(object.repairOrderId, 10);
                else if (typeof object.repairOrderId === "number")
                    message.repairOrderId = object.repairOrderId;
                else if (typeof object.repairOrderId === "object")
                    message.repairOrderId = new $util.LongBits(object.repairOrderId.low >>> 0, object.repairOrderId.high >>> 0).toNumber();
            if (object.partSkuId != null)
                message.partSkuId = String(object.partSkuId);
            if (object.partName != null)
                message.partName = String(object.partName);
            if (object.quantity != null)
                message.quantity = object.quantity | 0;
            return message;
        };

        /**
         * Creates a plain object from a UseSparePartArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.UseSparePartArgs
         * @static
         * @param {pbCsms.UseSparePartArgs} message UseSparePartArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UseSparePartArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.repairOrderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.repairOrderId = options.longs === String ? "0" : 0;
                object.partSkuId = "";
                object.partName = "";
                object.quantity = 0;
            }
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (typeof message.repairOrderId === "number")
                    object.repairOrderId = options.longs === String ? String(message.repairOrderId) : message.repairOrderId;
                else
                    object.repairOrderId = options.longs === String ? $util.Long.prototype.toString.call(message.repairOrderId) : options.longs === Number ? new $util.LongBits(message.repairOrderId.low >>> 0, message.repairOrderId.high >>> 0).toNumber() : message.repairOrderId;
            if (message.partSkuId != null && message.hasOwnProperty("partSkuId"))
                object.partSkuId = message.partSkuId;
            if (message.partName != null && message.hasOwnProperty("partName"))
                object.partName = message.partName;
            if (message.quantity != null && message.hasOwnProperty("quantity"))
                object.quantity = message.quantity;
            return object;
        };

        /**
         * Converts this UseSparePartArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.UseSparePartArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UseSparePartArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UseSparePartArgs
         * @function getTypeUrl
         * @memberof pbCsms.UseSparePartArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UseSparePartArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.UseSparePartArgs";
        };

        return UseSparePartArgs;
    })();

    pbCsms.FindSparePartUsageArgs = (function() {

        /**
         * Properties of a FindSparePartUsageArgs.
         * @memberof pbCsms
         * @interface IFindSparePartUsageArgs
         * @property {number|Long|null} [repairOrderId] FindSparePartUsageArgs repairOrderId
         * @property {number|null} [page] FindSparePartUsageArgs page
         * @property {number|null} [pageSize] FindSparePartUsageArgs pageSize
         */

        /**
         * Constructs a new FindSparePartUsageArgs.
         * @memberof pbCsms
         * @classdesc Represents a FindSparePartUsageArgs.
         * @implements IFindSparePartUsageArgs
         * @constructor
         * @param {pbCsms.IFindSparePartUsageArgs=} [properties] Properties to set
         */
        function FindSparePartUsageArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindSparePartUsageArgs repairOrderId.
         * @member {number|Long} repairOrderId
         * @memberof pbCsms.FindSparePartUsageArgs
         * @instance
         */
        FindSparePartUsageArgs.prototype.repairOrderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * FindSparePartUsageArgs page.
         * @member {number} page
         * @memberof pbCsms.FindSparePartUsageArgs
         * @instance
         */
        FindSparePartUsageArgs.prototype.page = 0;

        /**
         * FindSparePartUsageArgs pageSize.
         * @member {number} pageSize
         * @memberof pbCsms.FindSparePartUsageArgs
         * @instance
         */
        FindSparePartUsageArgs.prototype.pageSize = 0;

        /**
         * Creates a new FindSparePartUsageArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindSparePartUsageArgs
         * @static
         * @param {pbCsms.IFindSparePartUsageArgs=} [properties] Properties to set
         * @returns {pbCsms.FindSparePartUsageArgs} FindSparePartUsageArgs instance
         */
        FindSparePartUsageArgs.create = function create(properties) {
            return new FindSparePartUsageArgs(properties);
        };

        /**
         * Encodes the specified FindSparePartUsageArgs message. Does not implicitly {@link pbCsms.FindSparePartUsageArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindSparePartUsageArgs
         * @static
         * @param {pbCsms.IFindSparePartUsageArgs} message FindSparePartUsageArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindSparePartUsageArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.repairOrderId != null && Object.hasOwnProperty.call(message, "repairOrderId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.repairOrderId);
            if (message.page != null && Object.hasOwnProperty.call(message, "page"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.page);
            if (message.pageSize != null && Object.hasOwnProperty.call(message, "pageSize"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.pageSize);
            return writer;
        };

        /**
         * Encodes the specified FindSparePartUsageArgs message, length delimited. Does not implicitly {@link pbCsms.FindSparePartUsageArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindSparePartUsageArgs
         * @static
         * @param {pbCsms.IFindSparePartUsageArgs} message FindSparePartUsageArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindSparePartUsageArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindSparePartUsageArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindSparePartUsageArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindSparePartUsageArgs} FindSparePartUsageArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindSparePartUsageArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindSparePartUsageArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.repairOrderId = reader.int64();
                        break;
                    }
                case 2: {
                        message.page = reader.int32();
                        break;
                    }
                case 3: {
                        message.pageSize = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindSparePartUsageArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindSparePartUsageArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindSparePartUsageArgs} FindSparePartUsageArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindSparePartUsageArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindSparePartUsageArgs message.
         * @function verify
         * @memberof pbCsms.FindSparePartUsageArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindSparePartUsageArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (!$util.isInteger(message.repairOrderId) && !(message.repairOrderId && $util.isInteger(message.repairOrderId.low) && $util.isInteger(message.repairOrderId.high)))
                    return "repairOrderId: integer|Long expected";
            if (message.page != null && message.hasOwnProperty("page"))
                if (!$util.isInteger(message.page))
                    return "page: integer expected";
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                if (!$util.isInteger(message.pageSize))
                    return "pageSize: integer expected";
            return null;
        };

        /**
         * Creates a FindSparePartUsageArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindSparePartUsageArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindSparePartUsageArgs} FindSparePartUsageArgs
         */
        FindSparePartUsageArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindSparePartUsageArgs)
                return object;
            var message = new $root.pbCsms.FindSparePartUsageArgs();
            if (object.repairOrderId != null)
                if ($util.Long)
                    (message.repairOrderId = $util.Long.fromValue(object.repairOrderId)).unsigned = false;
                else if (typeof object.repairOrderId === "string")
                    message.repairOrderId = parseInt(object.repairOrderId, 10);
                else if (typeof object.repairOrderId === "number")
                    message.repairOrderId = object.repairOrderId;
                else if (typeof object.repairOrderId === "object")
                    message.repairOrderId = new $util.LongBits(object.repairOrderId.low >>> 0, object.repairOrderId.high >>> 0).toNumber();
            if (object.page != null)
                message.page = object.page | 0;
            if (object.pageSize != null)
                message.pageSize = object.pageSize | 0;
            return message;
        };

        /**
         * Creates a plain object from a FindSparePartUsageArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindSparePartUsageArgs
         * @static
         * @param {pbCsms.FindSparePartUsageArgs} message FindSparePartUsageArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindSparePartUsageArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.repairOrderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.repairOrderId = options.longs === String ? "0" : 0;
                object.page = 0;
                object.pageSize = 0;
            }
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (typeof message.repairOrderId === "number")
                    object.repairOrderId = options.longs === String ? String(message.repairOrderId) : message.repairOrderId;
                else
                    object.repairOrderId = options.longs === String ? $util.Long.prototype.toString.call(message.repairOrderId) : options.longs === Number ? new $util.LongBits(message.repairOrderId.low >>> 0, message.repairOrderId.high >>> 0).toNumber() : message.repairOrderId;
            if (message.page != null && message.hasOwnProperty("page"))
                object.page = message.page;
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                object.pageSize = message.pageSize;
            return object;
        };

        /**
         * Converts this FindSparePartUsageArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.FindSparePartUsageArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindSparePartUsageArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindSparePartUsageArgs
         * @function getTypeUrl
         * @memberof pbCsms.FindSparePartUsageArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindSparePartUsageArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindSparePartUsageArgs";
        };

        return FindSparePartUsageArgs;
    })();

    pbCsms.FindSparePartUsageReply = (function() {

        /**
         * Properties of a FindSparePartUsageReply.
         * @memberof pbCsms
         * @interface IFindSparePartUsageReply
         * @property {pbcommon.EnumCode|null} [code] FindSparePartUsageReply code
         * @property {string|null} [msg] FindSparePartUsageReply msg
         * @property {Array.<pbCsms.ISparePartUsage>|null} [data] FindSparePartUsageReply data
         * @property {number|null} [total] FindSparePartUsageReply total
         */

        /**
         * Constructs a new FindSparePartUsageReply.
         * @memberof pbCsms
         * @classdesc Represents a FindSparePartUsageReply.
         * @implements IFindSparePartUsageReply
         * @constructor
         * @param {pbCsms.IFindSparePartUsageReply=} [properties] Properties to set
         */
        function FindSparePartUsageReply(properties) {
            this.data = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindSparePartUsageReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbCsms.FindSparePartUsageReply
         * @instance
         */
        FindSparePartUsageReply.prototype.code = 0;

        /**
         * FindSparePartUsageReply msg.
         * @member {string} msg
         * @memberof pbCsms.FindSparePartUsageReply
         * @instance
         */
        FindSparePartUsageReply.prototype.msg = "";

        /**
         * FindSparePartUsageReply data.
         * @member {Array.<pbCsms.ISparePartUsage>} data
         * @memberof pbCsms.FindSparePartUsageReply
         * @instance
         */
        FindSparePartUsageReply.prototype.data = $util.emptyArray;

        /**
         * FindSparePartUsageReply total.
         * @member {number} total
         * @memberof pbCsms.FindSparePartUsageReply
         * @instance
         */
        FindSparePartUsageReply.prototype.total = 0;

        /**
         * Creates a new FindSparePartUsageReply instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindSparePartUsageReply
         * @static
         * @param {pbCsms.IFindSparePartUsageReply=} [properties] Properties to set
         * @returns {pbCsms.FindSparePartUsageReply} FindSparePartUsageReply instance
         */
        FindSparePartUsageReply.create = function create(properties) {
            return new FindSparePartUsageReply(properties);
        };

        /**
         * Encodes the specified FindSparePartUsageReply message. Does not implicitly {@link pbCsms.FindSparePartUsageReply.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindSparePartUsageReply
         * @static
         * @param {pbCsms.IFindSparePartUsageReply} message FindSparePartUsageReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindSparePartUsageReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && message.data.length)
                for (var i = 0; i < message.data.length; ++i)
                    $root.pbCsms.SparePartUsage.encode(message.data[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.total != null && Object.hasOwnProperty.call(message, "total"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.total);
            return writer;
        };

        /**
         * Encodes the specified FindSparePartUsageReply message, length delimited. Does not implicitly {@link pbCsms.FindSparePartUsageReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindSparePartUsageReply
         * @static
         * @param {pbCsms.IFindSparePartUsageReply} message FindSparePartUsageReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindSparePartUsageReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindSparePartUsageReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindSparePartUsageReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindSparePartUsageReply} FindSparePartUsageReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindSparePartUsageReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindSparePartUsageReply();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.msg = reader.string();
                        break;
                    }
                case 3: {
                        if (!(message.data && message.data.length))
                            message.data = [];
                        message.data.push($root.pbCsms.SparePartUsage.decode(reader, reader.uint32()));
                        break;
                    }
                case 4: {
                        message.total = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindSparePartUsageReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindSparePartUsageReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindSparePartUsageReply} FindSparePartUsageReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindSparePartUsageReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindSparePartUsageReply message.
         * @function verify
         * @memberof pbCsms.FindSparePartUsageReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindSparePartUsageReply.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.code != null && message.hasOwnProperty("code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 200:
                case 403:
                case 500:
                case 501:
                case 502:
                case 503:
                case 504:
                case 505:
                case 511:
                case 1001:
                case 1002:
                case 1003:
                case 1004:
                case 2002:
                case 2003:
                case 2004:
                case 2005:
                case 2006:
                case 2007:
                case 2008:
                case 2009:
                case 2010:
                case 2011:
                case 2012:
                case 2013:
                case 2014:
                case 2015:
                case 3001:
                case 3002:
                case 3003:
                case 5001:
                case 5002:
                case 10001:
                case 10002:
                case 20001:
                case 20002:
                case 20003:
                    break;
                }
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.data != null && message.hasOwnProperty("data")) {
                if (!Array.isArray(message.data))
                    return "data: array expected";
                for (var i = 0; i < message.data.length; ++i) {
                    var error = $root.pbCsms.SparePartUsage.verify(message.data[i]);
                    if (error)
                        return "data." + error;
                }
            }
            if (message.total != null && message.hasOwnProperty("total"))
                if (!$util.isInteger(message.total))
                    return "total: integer expected";
            return null;
        };

        /**
         * Creates a FindSparePartUsageReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindSparePartUsageReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindSparePartUsageReply} FindSparePartUsageReply
         */
        FindSparePartUsageReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindSparePartUsageReply)
                return object;
            var message = new $root.pbCsms.FindSparePartUsageReply();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "None":
            case 0:
                message.code = 0;
                break;
            case "Success":
            case 200:
                message.code = 200;
                break;
            case "Forbidden":
            case 403:
                message.code = 403;
                break;
            case "Fail":
            case 500:
                message.code = 500;
                break;
            case "Unknown":
            case 501:
                message.code = 501;
                break;
            case "Internal":
            case 502:
                message.code = 502;
                break;
            case "Invalid":
            case 503:
                message.code = 503;
                break;
            case "InvalidParam":
            case 504:
                message.code = 504;
                break;
            case "ParamError":
            case 505:
                message.code = 505;
                break;
            case "TooManyRequests":
            case 511:
                message.code = 511;
                break;
            case "FindError":
            case 1001:
                message.code = 1001;
                break;
            case "CreateError":
            case 1002:
                message.code = 1002;
                break;
            case "DeleteError":
            case 1003:
                message.code = 1003;
                break;
            case "UpdateError":
            case 1004:
                message.code = 1004;
                break;
            case "InvalidToken":
            case 2002:
                message.code = 2002;
                break;
            case "InvalidSign":
            case 2003:
                message.code = 2003;
                break;
            case "NotLogin":
            case 2004:
                message.code = 2004;
                break;
            case "LoginTimeout":
            case 2005:
                message.code = 2005;
                break;
            case "LoginError":
            case 2006:
                message.code = 2006;
                break;
            case "LoginForbidden":
            case 2007:
                message.code = 2007;
                break;
            case "LoginExpired":
            case 2008:
                message.code = 2008;
                break;
            case "LoginInvalid":
            case 2009:
                message.code = 2009;
                break;
            case "LoginInvalidPassword":
            case 2010:
                message.code = 2010;
                break;
            case "LoginInvalidUsername":
            case 2011:
                message.code = 2011;
                break;
            case "LoginInvalidEmail":
            case 2012:
                message.code = 2012;
                break;
            case "LoginInvalidPhone":
            case 2013:
                message.code = 2013;
                break;
            case "LoginInvalidUsernameOrEmail":
            case 2014:
                message.code = 2014;
                break;
            case "LoginSocketRepeat":
            case 2015:
                message.code = 2015;
                break;
            case "RoleIsNotExist":
            case 3001:
                message.code = 3001;
                break;
            case "UserIsExist":
            case 3002:
                message.code = 3002;
                break;
            case "UserIsBan":
            case 3003:
                message.code = 3003;
                break;
            case "TalkIsBan":
            case 5001:
                message.code = 5001;
                break;
            case "EnterRoomErr":
            case 5002:
                message.code = 5002;
                break;
            case "HalaChatNeedBuy":
            case 10001:
                message.code = 10001;
                break;
            case "HalaPriceOutRange":
            case 10002:
                message.code = 10002;
                break;
            case "GamePhaseNotMatch":
            case 20001:
                message.code = 20001;
                break;
            case "GameNotStarted":
            case 20002:
                message.code = 20002;
                break;
            case "InsufficientBalance":
            case 20003:
                message.code = 20003;
                break;
            }
            if (object.msg != null)
                message.msg = String(object.msg);
            if (object.data) {
                if (!Array.isArray(object.data))
                    throw TypeError(".pbCsms.FindSparePartUsageReply.data: array expected");
                message.data = [];
                for (var i = 0; i < object.data.length; ++i) {
                    if (typeof object.data[i] !== "object")
                        throw TypeError(".pbCsms.FindSparePartUsageReply.data: object expected");
                    message.data[i] = $root.pbCsms.SparePartUsage.fromObject(object.data[i]);
                }
            }
            if (object.total != null)
                message.total = object.total | 0;
            return message;
        };

        /**
         * Creates a plain object from a FindSparePartUsageReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindSparePartUsageReply
         * @static
         * @param {pbCsms.FindSparePartUsageReply} message FindSparePartUsageReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindSparePartUsageReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.data = [];
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
                object.total = 0;
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.data && message.data.length) {
                object.data = [];
                for (var j = 0; j < message.data.length; ++j)
                    object.data[j] = $root.pbCsms.SparePartUsage.toObject(message.data[j], options);
            }
            if (message.total != null && message.hasOwnProperty("total"))
                object.total = message.total;
            return object;
        };

        /**
         * Converts this FindSparePartUsageReply to JSON.
         * @function toJSON
         * @memberof pbCsms.FindSparePartUsageReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindSparePartUsageReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindSparePartUsageReply
         * @function getTypeUrl
         * @memberof pbCsms.FindSparePartUsageReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindSparePartUsageReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindSparePartUsageReply";
        };

        return FindSparePartUsageReply;
    })();

    pbCsms.QuoteRepairOrderArgs = (function() {

        /**
         * Properties of a QuoteRepairOrderArgs.
         * @memberof pbCsms
         * @interface IQuoteRepairOrderArgs
         * @property {number|Long|null} [id] QuoteRepairOrderArgs id
         * @property {number|null} [quoteAmount] QuoteRepairOrderArgs quoteAmount
         * @property {string|null} [remark] QuoteRepairOrderArgs remark
         * @property {Array.<pbCsms.IQuoteOutboundItem>|null} [outboundItems] QuoteRepairOrderArgs outboundItems
         */

        /**
         * Constructs a new QuoteRepairOrderArgs.
         * @memberof pbCsms
         * @classdesc Represents a QuoteRepairOrderArgs.
         * @implements IQuoteRepairOrderArgs
         * @constructor
         * @param {pbCsms.IQuoteRepairOrderArgs=} [properties] Properties to set
         */
        function QuoteRepairOrderArgs(properties) {
            this.outboundItems = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * QuoteRepairOrderArgs id.
         * @member {number|Long} id
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @instance
         */
        QuoteRepairOrderArgs.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * QuoteRepairOrderArgs quoteAmount.
         * @member {number} quoteAmount
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @instance
         */
        QuoteRepairOrderArgs.prototype.quoteAmount = 0;

        /**
         * QuoteRepairOrderArgs remark.
         * @member {string} remark
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @instance
         */
        QuoteRepairOrderArgs.prototype.remark = "";

        /**
         * QuoteRepairOrderArgs outboundItems.
         * @member {Array.<pbCsms.IQuoteOutboundItem>} outboundItems
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @instance
         */
        QuoteRepairOrderArgs.prototype.outboundItems = $util.emptyArray;

        /**
         * Creates a new QuoteRepairOrderArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @static
         * @param {pbCsms.IQuoteRepairOrderArgs=} [properties] Properties to set
         * @returns {pbCsms.QuoteRepairOrderArgs} QuoteRepairOrderArgs instance
         */
        QuoteRepairOrderArgs.create = function create(properties) {
            return new QuoteRepairOrderArgs(properties);
        };

        /**
         * Encodes the specified QuoteRepairOrderArgs message. Does not implicitly {@link pbCsms.QuoteRepairOrderArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @static
         * @param {pbCsms.IQuoteRepairOrderArgs} message QuoteRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuoteRepairOrderArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.quoteAmount != null && Object.hasOwnProperty.call(message, "quoteAmount"))
                writer.uint32(/* id 2, wireType 1 =*/17).double(message.quoteAmount);
            if (message.remark != null && Object.hasOwnProperty.call(message, "remark"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.remark);
            if (message.outboundItems != null && message.outboundItems.length)
                for (var i = 0; i < message.outboundItems.length; ++i)
                    $root.pbCsms.QuoteOutboundItem.encode(message.outboundItems[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified QuoteRepairOrderArgs message, length delimited. Does not implicitly {@link pbCsms.QuoteRepairOrderArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @static
         * @param {pbCsms.IQuoteRepairOrderArgs} message QuoteRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuoteRepairOrderArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a QuoteRepairOrderArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.QuoteRepairOrderArgs} QuoteRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuoteRepairOrderArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.QuoteRepairOrderArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.quoteAmount = reader.double();
                        break;
                    }
                case 3: {
                        message.remark = reader.string();
                        break;
                    }
                case 4: {
                        if (!(message.outboundItems && message.outboundItems.length))
                            message.outboundItems = [];
                        message.outboundItems.push($root.pbCsms.QuoteOutboundItem.decode(reader, reader.uint32()));
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a QuoteRepairOrderArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.QuoteRepairOrderArgs} QuoteRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuoteRepairOrderArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a QuoteRepairOrderArgs message.
         * @function verify
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        QuoteRepairOrderArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.quoteAmount != null && message.hasOwnProperty("quoteAmount"))
                if (typeof message.quoteAmount !== "number")
                    return "quoteAmount: number expected";
            if (message.remark != null && message.hasOwnProperty("remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            if (message.outboundItems != null && message.hasOwnProperty("outboundItems")) {
                if (!Array.isArray(message.outboundItems))
                    return "outboundItems: array expected";
                for (var i = 0; i < message.outboundItems.length; ++i) {
                    var error = $root.pbCsms.QuoteOutboundItem.verify(message.outboundItems[i]);
                    if (error)
                        return "outboundItems." + error;
                }
            }
            return null;
        };

        /**
         * Creates a QuoteRepairOrderArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.QuoteRepairOrderArgs} QuoteRepairOrderArgs
         */
        QuoteRepairOrderArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.QuoteRepairOrderArgs)
                return object;
            var message = new $root.pbCsms.QuoteRepairOrderArgs();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.quoteAmount != null)
                message.quoteAmount = Number(object.quoteAmount);
            if (object.remark != null)
                message.remark = String(object.remark);
            if (object.outboundItems) {
                if (!Array.isArray(object.outboundItems))
                    throw TypeError(".pbCsms.QuoteRepairOrderArgs.outboundItems: array expected");
                message.outboundItems = [];
                for (var i = 0; i < object.outboundItems.length; ++i) {
                    if (typeof object.outboundItems[i] !== "object")
                        throw TypeError(".pbCsms.QuoteRepairOrderArgs.outboundItems: object expected");
                    message.outboundItems[i] = $root.pbCsms.QuoteOutboundItem.fromObject(object.outboundItems[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a QuoteRepairOrderArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @static
         * @param {pbCsms.QuoteRepairOrderArgs} message QuoteRepairOrderArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        QuoteRepairOrderArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.outboundItems = [];
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.quoteAmount = 0;
                object.remark = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.quoteAmount != null && message.hasOwnProperty("quoteAmount"))
                object.quoteAmount = options.json && !isFinite(message.quoteAmount) ? String(message.quoteAmount) : message.quoteAmount;
            if (message.remark != null && message.hasOwnProperty("remark"))
                object.remark = message.remark;
            if (message.outboundItems && message.outboundItems.length) {
                object.outboundItems = [];
                for (var j = 0; j < message.outboundItems.length; ++j)
                    object.outboundItems[j] = $root.pbCsms.QuoteOutboundItem.toObject(message.outboundItems[j], options);
            }
            return object;
        };

        /**
         * Converts this QuoteRepairOrderArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        QuoteRepairOrderArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for QuoteRepairOrderArgs
         * @function getTypeUrl
         * @memberof pbCsms.QuoteRepairOrderArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        QuoteRepairOrderArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.QuoteRepairOrderArgs";
        };

        return QuoteRepairOrderArgs;
    })();

    pbCsms.QuoteOutboundItem = (function() {

        /**
         * Properties of a QuoteOutboundItem.
         * @memberof pbCsms
         * @interface IQuoteOutboundItem
         * @property {string|null} [skuCode] QuoteOutboundItem skuCode
         * @property {number|null} [quantity] QuoteOutboundItem quantity
         * @property {string|null} [locationCode] QuoteOutboundItem locationCode
         */

        /**
         * Constructs a new QuoteOutboundItem.
         * @memberof pbCsms
         * @classdesc Represents a QuoteOutboundItem.
         * @implements IQuoteOutboundItem
         * @constructor
         * @param {pbCsms.IQuoteOutboundItem=} [properties] Properties to set
         */
        function QuoteOutboundItem(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * QuoteOutboundItem skuCode.
         * @member {string} skuCode
         * @memberof pbCsms.QuoteOutboundItem
         * @instance
         */
        QuoteOutboundItem.prototype.skuCode = "";

        /**
         * QuoteOutboundItem quantity.
         * @member {number} quantity
         * @memberof pbCsms.QuoteOutboundItem
         * @instance
         */
        QuoteOutboundItem.prototype.quantity = 0;

        /**
         * QuoteOutboundItem locationCode.
         * @member {string} locationCode
         * @memberof pbCsms.QuoteOutboundItem
         * @instance
         */
        QuoteOutboundItem.prototype.locationCode = "";

        /**
         * Creates a new QuoteOutboundItem instance using the specified properties.
         * @function create
         * @memberof pbCsms.QuoteOutboundItem
         * @static
         * @param {pbCsms.IQuoteOutboundItem=} [properties] Properties to set
         * @returns {pbCsms.QuoteOutboundItem} QuoteOutboundItem instance
         */
        QuoteOutboundItem.create = function create(properties) {
            return new QuoteOutboundItem(properties);
        };

        /**
         * Encodes the specified QuoteOutboundItem message. Does not implicitly {@link pbCsms.QuoteOutboundItem.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.QuoteOutboundItem
         * @static
         * @param {pbCsms.IQuoteOutboundItem} message QuoteOutboundItem message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuoteOutboundItem.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.skuCode != null && Object.hasOwnProperty.call(message, "skuCode"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.skuCode);
            if (message.quantity != null && Object.hasOwnProperty.call(message, "quantity"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.quantity);
            if (message.locationCode != null && Object.hasOwnProperty.call(message, "locationCode"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.locationCode);
            return writer;
        };

        /**
         * Encodes the specified QuoteOutboundItem message, length delimited. Does not implicitly {@link pbCsms.QuoteOutboundItem.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.QuoteOutboundItem
         * @static
         * @param {pbCsms.IQuoteOutboundItem} message QuoteOutboundItem message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuoteOutboundItem.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a QuoteOutboundItem message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.QuoteOutboundItem
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.QuoteOutboundItem} QuoteOutboundItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuoteOutboundItem.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.QuoteOutboundItem();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.skuCode = reader.string();
                        break;
                    }
                case 2: {
                        message.quantity = reader.int32();
                        break;
                    }
                case 3: {
                        message.locationCode = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a QuoteOutboundItem message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.QuoteOutboundItem
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.QuoteOutboundItem} QuoteOutboundItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuoteOutboundItem.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a QuoteOutboundItem message.
         * @function verify
         * @memberof pbCsms.QuoteOutboundItem
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        QuoteOutboundItem.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.skuCode != null && message.hasOwnProperty("skuCode"))
                if (!$util.isString(message.skuCode))
                    return "skuCode: string expected";
            if (message.quantity != null && message.hasOwnProperty("quantity"))
                if (!$util.isInteger(message.quantity))
                    return "quantity: integer expected";
            if (message.locationCode != null && message.hasOwnProperty("locationCode"))
                if (!$util.isString(message.locationCode))
                    return "locationCode: string expected";
            return null;
        };

        /**
         * Creates a QuoteOutboundItem message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.QuoteOutboundItem
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.QuoteOutboundItem} QuoteOutboundItem
         */
        QuoteOutboundItem.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.QuoteOutboundItem)
                return object;
            var message = new $root.pbCsms.QuoteOutboundItem();
            if (object.skuCode != null)
                message.skuCode = String(object.skuCode);
            if (object.quantity != null)
                message.quantity = object.quantity | 0;
            if (object.locationCode != null)
                message.locationCode = String(object.locationCode);
            return message;
        };

        /**
         * Creates a plain object from a QuoteOutboundItem message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.QuoteOutboundItem
         * @static
         * @param {pbCsms.QuoteOutboundItem} message QuoteOutboundItem
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        QuoteOutboundItem.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.skuCode = "";
                object.quantity = 0;
                object.locationCode = "";
            }
            if (message.skuCode != null && message.hasOwnProperty("skuCode"))
                object.skuCode = message.skuCode;
            if (message.quantity != null && message.hasOwnProperty("quantity"))
                object.quantity = message.quantity;
            if (message.locationCode != null && message.hasOwnProperty("locationCode"))
                object.locationCode = message.locationCode;
            return object;
        };

        /**
         * Converts this QuoteOutboundItem to JSON.
         * @function toJSON
         * @memberof pbCsms.QuoteOutboundItem
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        QuoteOutboundItem.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for QuoteOutboundItem
         * @function getTypeUrl
         * @memberof pbCsms.QuoteOutboundItem
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        QuoteOutboundItem.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.QuoteOutboundItem";
        };

        return QuoteOutboundItem;
    })();

    pbCsms.ApproveRepairOrderArgs = (function() {

        /**
         * Properties of an ApproveRepairOrderArgs.
         * @memberof pbCsms
         * @interface IApproveRepairOrderArgs
         * @property {number|Long|null} [id] ApproveRepairOrderArgs id
         * @property {string|null} [remark] ApproveRepairOrderArgs remark
         */

        /**
         * Constructs a new ApproveRepairOrderArgs.
         * @memberof pbCsms
         * @classdesc Represents an ApproveRepairOrderArgs.
         * @implements IApproveRepairOrderArgs
         * @constructor
         * @param {pbCsms.IApproveRepairOrderArgs=} [properties] Properties to set
         */
        function ApproveRepairOrderArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ApproveRepairOrderArgs id.
         * @member {number|Long} id
         * @memberof pbCsms.ApproveRepairOrderArgs
         * @instance
         */
        ApproveRepairOrderArgs.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ApproveRepairOrderArgs remark.
         * @member {string} remark
         * @memberof pbCsms.ApproveRepairOrderArgs
         * @instance
         */
        ApproveRepairOrderArgs.prototype.remark = "";

        /**
         * Creates a new ApproveRepairOrderArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.ApproveRepairOrderArgs
         * @static
         * @param {pbCsms.IApproveRepairOrderArgs=} [properties] Properties to set
         * @returns {pbCsms.ApproveRepairOrderArgs} ApproveRepairOrderArgs instance
         */
        ApproveRepairOrderArgs.create = function create(properties) {
            return new ApproveRepairOrderArgs(properties);
        };

        /**
         * Encodes the specified ApproveRepairOrderArgs message. Does not implicitly {@link pbCsms.ApproveRepairOrderArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.ApproveRepairOrderArgs
         * @static
         * @param {pbCsms.IApproveRepairOrderArgs} message ApproveRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ApproveRepairOrderArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.remark != null && Object.hasOwnProperty.call(message, "remark"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.remark);
            return writer;
        };

        /**
         * Encodes the specified ApproveRepairOrderArgs message, length delimited. Does not implicitly {@link pbCsms.ApproveRepairOrderArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.ApproveRepairOrderArgs
         * @static
         * @param {pbCsms.IApproveRepairOrderArgs} message ApproveRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ApproveRepairOrderArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an ApproveRepairOrderArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.ApproveRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.ApproveRepairOrderArgs} ApproveRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ApproveRepairOrderArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.ApproveRepairOrderArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.remark = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an ApproveRepairOrderArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.ApproveRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.ApproveRepairOrderArgs} ApproveRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ApproveRepairOrderArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an ApproveRepairOrderArgs message.
         * @function verify
         * @memberof pbCsms.ApproveRepairOrderArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ApproveRepairOrderArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.remark != null && message.hasOwnProperty("remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            return null;
        };

        /**
         * Creates an ApproveRepairOrderArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.ApproveRepairOrderArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.ApproveRepairOrderArgs} ApproveRepairOrderArgs
         */
        ApproveRepairOrderArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.ApproveRepairOrderArgs)
                return object;
            var message = new $root.pbCsms.ApproveRepairOrderArgs();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.remark != null)
                message.remark = String(object.remark);
            return message;
        };

        /**
         * Creates a plain object from an ApproveRepairOrderArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.ApproveRepairOrderArgs
         * @static
         * @param {pbCsms.ApproveRepairOrderArgs} message ApproveRepairOrderArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ApproveRepairOrderArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.remark = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.remark != null && message.hasOwnProperty("remark"))
                object.remark = message.remark;
            return object;
        };

        /**
         * Converts this ApproveRepairOrderArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.ApproveRepairOrderArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ApproveRepairOrderArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ApproveRepairOrderArgs
         * @function getTypeUrl
         * @memberof pbCsms.ApproveRepairOrderArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ApproveRepairOrderArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.ApproveRepairOrderArgs";
        };

        return ApproveRepairOrderArgs;
    })();

    pbCsms.PayRepairOrderArgs = (function() {

        /**
         * Properties of a PayRepairOrderArgs.
         * @memberof pbCsms
         * @interface IPayRepairOrderArgs
         * @property {number|Long|null} [id] PayRepairOrderArgs id
         * @property {number|null} [paymentMethod] PayRepairOrderArgs paymentMethod
         * @property {string|null} [remark] PayRepairOrderArgs remark
         */

        /**
         * Constructs a new PayRepairOrderArgs.
         * @memberof pbCsms
         * @classdesc Represents a PayRepairOrderArgs.
         * @implements IPayRepairOrderArgs
         * @constructor
         * @param {pbCsms.IPayRepairOrderArgs=} [properties] Properties to set
         */
        function PayRepairOrderArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PayRepairOrderArgs id.
         * @member {number|Long} id
         * @memberof pbCsms.PayRepairOrderArgs
         * @instance
         */
        PayRepairOrderArgs.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PayRepairOrderArgs paymentMethod.
         * @member {number} paymentMethod
         * @memberof pbCsms.PayRepairOrderArgs
         * @instance
         */
        PayRepairOrderArgs.prototype.paymentMethod = 0;

        /**
         * PayRepairOrderArgs remark.
         * @member {string} remark
         * @memberof pbCsms.PayRepairOrderArgs
         * @instance
         */
        PayRepairOrderArgs.prototype.remark = "";

        /**
         * Creates a new PayRepairOrderArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.PayRepairOrderArgs
         * @static
         * @param {pbCsms.IPayRepairOrderArgs=} [properties] Properties to set
         * @returns {pbCsms.PayRepairOrderArgs} PayRepairOrderArgs instance
         */
        PayRepairOrderArgs.create = function create(properties) {
            return new PayRepairOrderArgs(properties);
        };

        /**
         * Encodes the specified PayRepairOrderArgs message. Does not implicitly {@link pbCsms.PayRepairOrderArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.PayRepairOrderArgs
         * @static
         * @param {pbCsms.IPayRepairOrderArgs} message PayRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PayRepairOrderArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.paymentMethod != null && Object.hasOwnProperty.call(message, "paymentMethod"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.paymentMethod);
            if (message.remark != null && Object.hasOwnProperty.call(message, "remark"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.remark);
            return writer;
        };

        /**
         * Encodes the specified PayRepairOrderArgs message, length delimited. Does not implicitly {@link pbCsms.PayRepairOrderArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.PayRepairOrderArgs
         * @static
         * @param {pbCsms.IPayRepairOrderArgs} message PayRepairOrderArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PayRepairOrderArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PayRepairOrderArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.PayRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.PayRepairOrderArgs} PayRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PayRepairOrderArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.PayRepairOrderArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int64();
                        break;
                    }
                case 2: {
                        message.paymentMethod = reader.int32();
                        break;
                    }
                case 3: {
                        message.remark = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PayRepairOrderArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.PayRepairOrderArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.PayRepairOrderArgs} PayRepairOrderArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PayRepairOrderArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PayRepairOrderArgs message.
         * @function verify
         * @memberof pbCsms.PayRepairOrderArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PayRepairOrderArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.paymentMethod != null && message.hasOwnProperty("paymentMethod"))
                if (!$util.isInteger(message.paymentMethod))
                    return "paymentMethod: integer expected";
            if (message.remark != null && message.hasOwnProperty("remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            return null;
        };

        /**
         * Creates a PayRepairOrderArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.PayRepairOrderArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.PayRepairOrderArgs} PayRepairOrderArgs
         */
        PayRepairOrderArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.PayRepairOrderArgs)
                return object;
            var message = new $root.pbCsms.PayRepairOrderArgs();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.paymentMethod != null)
                message.paymentMethod = object.paymentMethod | 0;
            if (object.remark != null)
                message.remark = String(object.remark);
            return message;
        };

        /**
         * Creates a plain object from a PayRepairOrderArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.PayRepairOrderArgs
         * @static
         * @param {pbCsms.PayRepairOrderArgs} message PayRepairOrderArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PayRepairOrderArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.paymentMethod = 0;
                object.remark = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.paymentMethod != null && message.hasOwnProperty("paymentMethod"))
                object.paymentMethod = message.paymentMethod;
            if (message.remark != null && message.hasOwnProperty("remark"))
                object.remark = message.remark;
            return object;
        };

        /**
         * Converts this PayRepairOrderArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.PayRepairOrderArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PayRepairOrderArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PayRepairOrderArgs
         * @function getTypeUrl
         * @memberof pbCsms.PayRepairOrderArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PayRepairOrderArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.PayRepairOrderArgs";
        };

        return PayRepairOrderArgs;
    })();

    pbCsms.UploadRepairOrderImageArgs = (function() {

        /**
         * Properties of an UploadRepairOrderImageArgs.
         * @memberof pbCsms
         * @interface IUploadRepairOrderImageArgs
         * @property {number|Long|null} [repairOrderId] UploadRepairOrderImageArgs repairOrderId
         * @property {string|null} [url] UploadRepairOrderImageArgs url
         * @property {number|null} [type] UploadRepairOrderImageArgs type
         * @property {number|null} [sort] UploadRepairOrderImageArgs sort
         * @property {string|null} [description] UploadRepairOrderImageArgs description
         * @property {string|null} [operatorId] UploadRepairOrderImageArgs operatorId
         * @property {string|null} [operatorName] UploadRepairOrderImageArgs operatorName
         */

        /**
         * Constructs a new UploadRepairOrderImageArgs.
         * @memberof pbCsms
         * @classdesc Represents an UploadRepairOrderImageArgs.
         * @implements IUploadRepairOrderImageArgs
         * @constructor
         * @param {pbCsms.IUploadRepairOrderImageArgs=} [properties] Properties to set
         */
        function UploadRepairOrderImageArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UploadRepairOrderImageArgs repairOrderId.
         * @member {number|Long} repairOrderId
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @instance
         */
        UploadRepairOrderImageArgs.prototype.repairOrderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UploadRepairOrderImageArgs url.
         * @member {string} url
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @instance
         */
        UploadRepairOrderImageArgs.prototype.url = "";

        /**
         * UploadRepairOrderImageArgs type.
         * @member {number} type
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @instance
         */
        UploadRepairOrderImageArgs.prototype.type = 0;

        /**
         * UploadRepairOrderImageArgs sort.
         * @member {number} sort
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @instance
         */
        UploadRepairOrderImageArgs.prototype.sort = 0;

        /**
         * UploadRepairOrderImageArgs description.
         * @member {string} description
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @instance
         */
        UploadRepairOrderImageArgs.prototype.description = "";

        /**
         * UploadRepairOrderImageArgs operatorId.
         * @member {string} operatorId
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @instance
         */
        UploadRepairOrderImageArgs.prototype.operatorId = "";

        /**
         * UploadRepairOrderImageArgs operatorName.
         * @member {string} operatorName
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @instance
         */
        UploadRepairOrderImageArgs.prototype.operatorName = "";

        /**
         * Creates a new UploadRepairOrderImageArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @static
         * @param {pbCsms.IUploadRepairOrderImageArgs=} [properties] Properties to set
         * @returns {pbCsms.UploadRepairOrderImageArgs} UploadRepairOrderImageArgs instance
         */
        UploadRepairOrderImageArgs.create = function create(properties) {
            return new UploadRepairOrderImageArgs(properties);
        };

        /**
         * Encodes the specified UploadRepairOrderImageArgs message. Does not implicitly {@link pbCsms.UploadRepairOrderImageArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @static
         * @param {pbCsms.IUploadRepairOrderImageArgs} message UploadRepairOrderImageArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UploadRepairOrderImageArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.repairOrderId != null && Object.hasOwnProperty.call(message, "repairOrderId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.repairOrderId);
            if (message.url != null && Object.hasOwnProperty.call(message, "url"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.url);
            if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.type);
            if (message.sort != null && Object.hasOwnProperty.call(message, "sort"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.sort);
            if (message.description != null && Object.hasOwnProperty.call(message, "description"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.description);
            if (message.operatorId != null && Object.hasOwnProperty.call(message, "operatorId"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.operatorId);
            if (message.operatorName != null && Object.hasOwnProperty.call(message, "operatorName"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.operatorName);
            return writer;
        };

        /**
         * Encodes the specified UploadRepairOrderImageArgs message, length delimited. Does not implicitly {@link pbCsms.UploadRepairOrderImageArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @static
         * @param {pbCsms.IUploadRepairOrderImageArgs} message UploadRepairOrderImageArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UploadRepairOrderImageArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UploadRepairOrderImageArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.UploadRepairOrderImageArgs} UploadRepairOrderImageArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UploadRepairOrderImageArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.UploadRepairOrderImageArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.repairOrderId = reader.int64();
                        break;
                    }
                case 2: {
                        message.url = reader.string();
                        break;
                    }
                case 3: {
                        message.type = reader.int32();
                        break;
                    }
                case 4: {
                        message.sort = reader.int32();
                        break;
                    }
                case 5: {
                        message.description = reader.string();
                        break;
                    }
                case 6: {
                        message.operatorId = reader.string();
                        break;
                    }
                case 7: {
                        message.operatorName = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UploadRepairOrderImageArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.UploadRepairOrderImageArgs} UploadRepairOrderImageArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UploadRepairOrderImageArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UploadRepairOrderImageArgs message.
         * @function verify
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UploadRepairOrderImageArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (!$util.isInteger(message.repairOrderId) && !(message.repairOrderId && $util.isInteger(message.repairOrderId.low) && $util.isInteger(message.repairOrderId.high)))
                    return "repairOrderId: integer|Long expected";
            if (message.url != null && message.hasOwnProperty("url"))
                if (!$util.isString(message.url))
                    return "url: string expected";
            if (message.type != null && message.hasOwnProperty("type"))
                if (!$util.isInteger(message.type))
                    return "type: integer expected";
            if (message.sort != null && message.hasOwnProperty("sort"))
                if (!$util.isInteger(message.sort))
                    return "sort: integer expected";
            if (message.description != null && message.hasOwnProperty("description"))
                if (!$util.isString(message.description))
                    return "description: string expected";
            if (message.operatorId != null && message.hasOwnProperty("operatorId"))
                if (!$util.isString(message.operatorId))
                    return "operatorId: string expected";
            if (message.operatorName != null && message.hasOwnProperty("operatorName"))
                if (!$util.isString(message.operatorName))
                    return "operatorName: string expected";
            return null;
        };

        /**
         * Creates an UploadRepairOrderImageArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.UploadRepairOrderImageArgs} UploadRepairOrderImageArgs
         */
        UploadRepairOrderImageArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.UploadRepairOrderImageArgs)
                return object;
            var message = new $root.pbCsms.UploadRepairOrderImageArgs();
            if (object.repairOrderId != null)
                if ($util.Long)
                    (message.repairOrderId = $util.Long.fromValue(object.repairOrderId)).unsigned = false;
                else if (typeof object.repairOrderId === "string")
                    message.repairOrderId = parseInt(object.repairOrderId, 10);
                else if (typeof object.repairOrderId === "number")
                    message.repairOrderId = object.repairOrderId;
                else if (typeof object.repairOrderId === "object")
                    message.repairOrderId = new $util.LongBits(object.repairOrderId.low >>> 0, object.repairOrderId.high >>> 0).toNumber();
            if (object.url != null)
                message.url = String(object.url);
            if (object.type != null)
                message.type = object.type | 0;
            if (object.sort != null)
                message.sort = object.sort | 0;
            if (object.description != null)
                message.description = String(object.description);
            if (object.operatorId != null)
                message.operatorId = String(object.operatorId);
            if (object.operatorName != null)
                message.operatorName = String(object.operatorName);
            return message;
        };

        /**
         * Creates a plain object from an UploadRepairOrderImageArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @static
         * @param {pbCsms.UploadRepairOrderImageArgs} message UploadRepairOrderImageArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UploadRepairOrderImageArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.repairOrderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.repairOrderId = options.longs === String ? "0" : 0;
                object.url = "";
                object.type = 0;
                object.sort = 0;
                object.description = "";
                object.operatorId = "";
                object.operatorName = "";
            }
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (typeof message.repairOrderId === "number")
                    object.repairOrderId = options.longs === String ? String(message.repairOrderId) : message.repairOrderId;
                else
                    object.repairOrderId = options.longs === String ? $util.Long.prototype.toString.call(message.repairOrderId) : options.longs === Number ? new $util.LongBits(message.repairOrderId.low >>> 0, message.repairOrderId.high >>> 0).toNumber() : message.repairOrderId;
            if (message.url != null && message.hasOwnProperty("url"))
                object.url = message.url;
            if (message.type != null && message.hasOwnProperty("type"))
                object.type = message.type;
            if (message.sort != null && message.hasOwnProperty("sort"))
                object.sort = message.sort;
            if (message.description != null && message.hasOwnProperty("description"))
                object.description = message.description;
            if (message.operatorId != null && message.hasOwnProperty("operatorId"))
                object.operatorId = message.operatorId;
            if (message.operatorName != null && message.hasOwnProperty("operatorName"))
                object.operatorName = message.operatorName;
            return object;
        };

        /**
         * Converts this UploadRepairOrderImageArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UploadRepairOrderImageArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UploadRepairOrderImageArgs
         * @function getTypeUrl
         * @memberof pbCsms.UploadRepairOrderImageArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UploadRepairOrderImageArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.UploadRepairOrderImageArgs";
        };

        return UploadRepairOrderImageArgs;
    })();

    pbCsms.FindRepairOrderImageListArgs = (function() {

        /**
         * Properties of a FindRepairOrderImageListArgs.
         * @memberof pbCsms
         * @interface IFindRepairOrderImageListArgs
         * @property {number|Long|null} [repairOrderId] FindRepairOrderImageListArgs repairOrderId
         * @property {number|null} [type] FindRepairOrderImageListArgs type
         */

        /**
         * Constructs a new FindRepairOrderImageListArgs.
         * @memberof pbCsms
         * @classdesc Represents a FindRepairOrderImageListArgs.
         * @implements IFindRepairOrderImageListArgs
         * @constructor
         * @param {pbCsms.IFindRepairOrderImageListArgs=} [properties] Properties to set
         */
        function FindRepairOrderImageListArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindRepairOrderImageListArgs repairOrderId.
         * @member {number|Long} repairOrderId
         * @memberof pbCsms.FindRepairOrderImageListArgs
         * @instance
         */
        FindRepairOrderImageListArgs.prototype.repairOrderId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * FindRepairOrderImageListArgs type.
         * @member {number} type
         * @memberof pbCsms.FindRepairOrderImageListArgs
         * @instance
         */
        FindRepairOrderImageListArgs.prototype.type = 0;

        /**
         * Creates a new FindRepairOrderImageListArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindRepairOrderImageListArgs
         * @static
         * @param {pbCsms.IFindRepairOrderImageListArgs=} [properties] Properties to set
         * @returns {pbCsms.FindRepairOrderImageListArgs} FindRepairOrderImageListArgs instance
         */
        FindRepairOrderImageListArgs.create = function create(properties) {
            return new FindRepairOrderImageListArgs(properties);
        };

        /**
         * Encodes the specified FindRepairOrderImageListArgs message. Does not implicitly {@link pbCsms.FindRepairOrderImageListArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindRepairOrderImageListArgs
         * @static
         * @param {pbCsms.IFindRepairOrderImageListArgs} message FindRepairOrderImageListArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderImageListArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.repairOrderId != null && Object.hasOwnProperty.call(message, "repairOrderId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.repairOrderId);
            if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.type);
            return writer;
        };

        /**
         * Encodes the specified FindRepairOrderImageListArgs message, length delimited. Does not implicitly {@link pbCsms.FindRepairOrderImageListArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindRepairOrderImageListArgs
         * @static
         * @param {pbCsms.IFindRepairOrderImageListArgs} message FindRepairOrderImageListArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderImageListArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindRepairOrderImageListArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindRepairOrderImageListArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindRepairOrderImageListArgs} FindRepairOrderImageListArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderImageListArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindRepairOrderImageListArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.repairOrderId = reader.int64();
                        break;
                    }
                case 2: {
                        message.type = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindRepairOrderImageListArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindRepairOrderImageListArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindRepairOrderImageListArgs} FindRepairOrderImageListArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderImageListArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindRepairOrderImageListArgs message.
         * @function verify
         * @memberof pbCsms.FindRepairOrderImageListArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindRepairOrderImageListArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (!$util.isInteger(message.repairOrderId) && !(message.repairOrderId && $util.isInteger(message.repairOrderId.low) && $util.isInteger(message.repairOrderId.high)))
                    return "repairOrderId: integer|Long expected";
            if (message.type != null && message.hasOwnProperty("type"))
                if (!$util.isInteger(message.type))
                    return "type: integer expected";
            return null;
        };

        /**
         * Creates a FindRepairOrderImageListArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindRepairOrderImageListArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindRepairOrderImageListArgs} FindRepairOrderImageListArgs
         */
        FindRepairOrderImageListArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindRepairOrderImageListArgs)
                return object;
            var message = new $root.pbCsms.FindRepairOrderImageListArgs();
            if (object.repairOrderId != null)
                if ($util.Long)
                    (message.repairOrderId = $util.Long.fromValue(object.repairOrderId)).unsigned = false;
                else if (typeof object.repairOrderId === "string")
                    message.repairOrderId = parseInt(object.repairOrderId, 10);
                else if (typeof object.repairOrderId === "number")
                    message.repairOrderId = object.repairOrderId;
                else if (typeof object.repairOrderId === "object")
                    message.repairOrderId = new $util.LongBits(object.repairOrderId.low >>> 0, object.repairOrderId.high >>> 0).toNumber();
            if (object.type != null)
                message.type = object.type | 0;
            return message;
        };

        /**
         * Creates a plain object from a FindRepairOrderImageListArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindRepairOrderImageListArgs
         * @static
         * @param {pbCsms.FindRepairOrderImageListArgs} message FindRepairOrderImageListArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindRepairOrderImageListArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.repairOrderId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.repairOrderId = options.longs === String ? "0" : 0;
                object.type = 0;
            }
            if (message.repairOrderId != null && message.hasOwnProperty("repairOrderId"))
                if (typeof message.repairOrderId === "number")
                    object.repairOrderId = options.longs === String ? String(message.repairOrderId) : message.repairOrderId;
                else
                    object.repairOrderId = options.longs === String ? $util.Long.prototype.toString.call(message.repairOrderId) : options.longs === Number ? new $util.LongBits(message.repairOrderId.low >>> 0, message.repairOrderId.high >>> 0).toNumber() : message.repairOrderId;
            if (message.type != null && message.hasOwnProperty("type"))
                object.type = message.type;
            return object;
        };

        /**
         * Converts this FindRepairOrderImageListArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.FindRepairOrderImageListArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindRepairOrderImageListArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindRepairOrderImageListArgs
         * @function getTypeUrl
         * @memberof pbCsms.FindRepairOrderImageListArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindRepairOrderImageListArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindRepairOrderImageListArgs";
        };

        return FindRepairOrderImageListArgs;
    })();

    pbCsms.FindRepairOrderImageListReply = (function() {

        /**
         * Properties of a FindRepairOrderImageListReply.
         * @memberof pbCsms
         * @interface IFindRepairOrderImageListReply
         * @property {pbcommon.EnumCode|null} [code] FindRepairOrderImageListReply code
         * @property {string|null} [msg] FindRepairOrderImageListReply msg
         * @property {Array.<pbCsms.IRepairOrderImage>|null} [data] FindRepairOrderImageListReply data
         */

        /**
         * Constructs a new FindRepairOrderImageListReply.
         * @memberof pbCsms
         * @classdesc Represents a FindRepairOrderImageListReply.
         * @implements IFindRepairOrderImageListReply
         * @constructor
         * @param {pbCsms.IFindRepairOrderImageListReply=} [properties] Properties to set
         */
        function FindRepairOrderImageListReply(properties) {
            this.data = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindRepairOrderImageListReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbCsms.FindRepairOrderImageListReply
         * @instance
         */
        FindRepairOrderImageListReply.prototype.code = 0;

        /**
         * FindRepairOrderImageListReply msg.
         * @member {string} msg
         * @memberof pbCsms.FindRepairOrderImageListReply
         * @instance
         */
        FindRepairOrderImageListReply.prototype.msg = "";

        /**
         * FindRepairOrderImageListReply data.
         * @member {Array.<pbCsms.IRepairOrderImage>} data
         * @memberof pbCsms.FindRepairOrderImageListReply
         * @instance
         */
        FindRepairOrderImageListReply.prototype.data = $util.emptyArray;

        /**
         * Creates a new FindRepairOrderImageListReply instance using the specified properties.
         * @function create
         * @memberof pbCsms.FindRepairOrderImageListReply
         * @static
         * @param {pbCsms.IFindRepairOrderImageListReply=} [properties] Properties to set
         * @returns {pbCsms.FindRepairOrderImageListReply} FindRepairOrderImageListReply instance
         */
        FindRepairOrderImageListReply.create = function create(properties) {
            return new FindRepairOrderImageListReply(properties);
        };

        /**
         * Encodes the specified FindRepairOrderImageListReply message. Does not implicitly {@link pbCsms.FindRepairOrderImageListReply.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.FindRepairOrderImageListReply
         * @static
         * @param {pbCsms.IFindRepairOrderImageListReply} message FindRepairOrderImageListReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderImageListReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && message.data.length)
                for (var i = 0; i < message.data.length; ++i)
                    $root.pbCsms.RepairOrderImage.encode(message.data[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified FindRepairOrderImageListReply message, length delimited. Does not implicitly {@link pbCsms.FindRepairOrderImageListReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.FindRepairOrderImageListReply
         * @static
         * @param {pbCsms.IFindRepairOrderImageListReply} message FindRepairOrderImageListReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindRepairOrderImageListReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindRepairOrderImageListReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.FindRepairOrderImageListReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.FindRepairOrderImageListReply} FindRepairOrderImageListReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderImageListReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.FindRepairOrderImageListReply();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.msg = reader.string();
                        break;
                    }
                case 3: {
                        if (!(message.data && message.data.length))
                            message.data = [];
                        message.data.push($root.pbCsms.RepairOrderImage.decode(reader, reader.uint32()));
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FindRepairOrderImageListReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.FindRepairOrderImageListReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.FindRepairOrderImageListReply} FindRepairOrderImageListReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindRepairOrderImageListReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindRepairOrderImageListReply message.
         * @function verify
         * @memberof pbCsms.FindRepairOrderImageListReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindRepairOrderImageListReply.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.code != null && message.hasOwnProperty("code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 200:
                case 403:
                case 500:
                case 501:
                case 502:
                case 503:
                case 504:
                case 505:
                case 511:
                case 1001:
                case 1002:
                case 1003:
                case 1004:
                case 2002:
                case 2003:
                case 2004:
                case 2005:
                case 2006:
                case 2007:
                case 2008:
                case 2009:
                case 2010:
                case 2011:
                case 2012:
                case 2013:
                case 2014:
                case 2015:
                case 3001:
                case 3002:
                case 3003:
                case 5001:
                case 5002:
                case 10001:
                case 10002:
                case 20001:
                case 20002:
                case 20003:
                    break;
                }
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.data != null && message.hasOwnProperty("data")) {
                if (!Array.isArray(message.data))
                    return "data: array expected";
                for (var i = 0; i < message.data.length; ++i) {
                    var error = $root.pbCsms.RepairOrderImage.verify(message.data[i]);
                    if (error)
                        return "data." + error;
                }
            }
            return null;
        };

        /**
         * Creates a FindRepairOrderImageListReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.FindRepairOrderImageListReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.FindRepairOrderImageListReply} FindRepairOrderImageListReply
         */
        FindRepairOrderImageListReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.FindRepairOrderImageListReply)
                return object;
            var message = new $root.pbCsms.FindRepairOrderImageListReply();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "None":
            case 0:
                message.code = 0;
                break;
            case "Success":
            case 200:
                message.code = 200;
                break;
            case "Forbidden":
            case 403:
                message.code = 403;
                break;
            case "Fail":
            case 500:
                message.code = 500;
                break;
            case "Unknown":
            case 501:
                message.code = 501;
                break;
            case "Internal":
            case 502:
                message.code = 502;
                break;
            case "Invalid":
            case 503:
                message.code = 503;
                break;
            case "InvalidParam":
            case 504:
                message.code = 504;
                break;
            case "ParamError":
            case 505:
                message.code = 505;
                break;
            case "TooManyRequests":
            case 511:
                message.code = 511;
                break;
            case "FindError":
            case 1001:
                message.code = 1001;
                break;
            case "CreateError":
            case 1002:
                message.code = 1002;
                break;
            case "DeleteError":
            case 1003:
                message.code = 1003;
                break;
            case "UpdateError":
            case 1004:
                message.code = 1004;
                break;
            case "InvalidToken":
            case 2002:
                message.code = 2002;
                break;
            case "InvalidSign":
            case 2003:
                message.code = 2003;
                break;
            case "NotLogin":
            case 2004:
                message.code = 2004;
                break;
            case "LoginTimeout":
            case 2005:
                message.code = 2005;
                break;
            case "LoginError":
            case 2006:
                message.code = 2006;
                break;
            case "LoginForbidden":
            case 2007:
                message.code = 2007;
                break;
            case "LoginExpired":
            case 2008:
                message.code = 2008;
                break;
            case "LoginInvalid":
            case 2009:
                message.code = 2009;
                break;
            case "LoginInvalidPassword":
            case 2010:
                message.code = 2010;
                break;
            case "LoginInvalidUsername":
            case 2011:
                message.code = 2011;
                break;
            case "LoginInvalidEmail":
            case 2012:
                message.code = 2012;
                break;
            case "LoginInvalidPhone":
            case 2013:
                message.code = 2013;
                break;
            case "LoginInvalidUsernameOrEmail":
            case 2014:
                message.code = 2014;
                break;
            case "LoginSocketRepeat":
            case 2015:
                message.code = 2015;
                break;
            case "RoleIsNotExist":
            case 3001:
                message.code = 3001;
                break;
            case "UserIsExist":
            case 3002:
                message.code = 3002;
                break;
            case "UserIsBan":
            case 3003:
                message.code = 3003;
                break;
            case "TalkIsBan":
            case 5001:
                message.code = 5001;
                break;
            case "EnterRoomErr":
            case 5002:
                message.code = 5002;
                break;
            case "HalaChatNeedBuy":
            case 10001:
                message.code = 10001;
                break;
            case "HalaPriceOutRange":
            case 10002:
                message.code = 10002;
                break;
            case "GamePhaseNotMatch":
            case 20001:
                message.code = 20001;
                break;
            case "GameNotStarted":
            case 20002:
                message.code = 20002;
                break;
            case "InsufficientBalance":
            case 20003:
                message.code = 20003;
                break;
            }
            if (object.msg != null)
                message.msg = String(object.msg);
            if (object.data) {
                if (!Array.isArray(object.data))
                    throw TypeError(".pbCsms.FindRepairOrderImageListReply.data: array expected");
                message.data = [];
                for (var i = 0; i < object.data.length; ++i) {
                    if (typeof object.data[i] !== "object")
                        throw TypeError(".pbCsms.FindRepairOrderImageListReply.data: object expected");
                    message.data[i] = $root.pbCsms.RepairOrderImage.fromObject(object.data[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a FindRepairOrderImageListReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.FindRepairOrderImageListReply
         * @static
         * @param {pbCsms.FindRepairOrderImageListReply} message FindRepairOrderImageListReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindRepairOrderImageListReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.data = [];
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.data && message.data.length) {
                object.data = [];
                for (var j = 0; j < message.data.length; ++j)
                    object.data[j] = $root.pbCsms.RepairOrderImage.toObject(message.data[j], options);
            }
            return object;
        };

        /**
         * Converts this FindRepairOrderImageListReply to JSON.
         * @function toJSON
         * @memberof pbCsms.FindRepairOrderImageListReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindRepairOrderImageListReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindRepairOrderImageListReply
         * @function getTypeUrl
         * @memberof pbCsms.FindRepairOrderImageListReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindRepairOrderImageListReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.FindRepairOrderImageListReply";
        };

        return FindRepairOrderImageListReply;
    })();

    pbCsms.GetStatisticsArgs = (function() {

        /**
         * Properties of a GetStatisticsArgs.
         * @memberof pbCsms
         * @interface IGetStatisticsArgs
         * @property {number|null} [timeRange] GetStatisticsArgs timeRange
         */

        /**
         * Constructs a new GetStatisticsArgs.
         * @memberof pbCsms
         * @classdesc Represents a GetStatisticsArgs.
         * @implements IGetStatisticsArgs
         * @constructor
         * @param {pbCsms.IGetStatisticsArgs=} [properties] Properties to set
         */
        function GetStatisticsArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetStatisticsArgs timeRange.
         * @member {number} timeRange
         * @memberof pbCsms.GetStatisticsArgs
         * @instance
         */
        GetStatisticsArgs.prototype.timeRange = 0;

        /**
         * Creates a new GetStatisticsArgs instance using the specified properties.
         * @function create
         * @memberof pbCsms.GetStatisticsArgs
         * @static
         * @param {pbCsms.IGetStatisticsArgs=} [properties] Properties to set
         * @returns {pbCsms.GetStatisticsArgs} GetStatisticsArgs instance
         */
        GetStatisticsArgs.create = function create(properties) {
            return new GetStatisticsArgs(properties);
        };

        /**
         * Encodes the specified GetStatisticsArgs message. Does not implicitly {@link pbCsms.GetStatisticsArgs.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.GetStatisticsArgs
         * @static
         * @param {pbCsms.IGetStatisticsArgs} message GetStatisticsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetStatisticsArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.timeRange != null && Object.hasOwnProperty.call(message, "timeRange"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.timeRange);
            return writer;
        };

        /**
         * Encodes the specified GetStatisticsArgs message, length delimited. Does not implicitly {@link pbCsms.GetStatisticsArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.GetStatisticsArgs
         * @static
         * @param {pbCsms.IGetStatisticsArgs} message GetStatisticsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetStatisticsArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetStatisticsArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.GetStatisticsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.GetStatisticsArgs} GetStatisticsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetStatisticsArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.GetStatisticsArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.timeRange = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GetStatisticsArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.GetStatisticsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.GetStatisticsArgs} GetStatisticsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetStatisticsArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetStatisticsArgs message.
         * @function verify
         * @memberof pbCsms.GetStatisticsArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetStatisticsArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.timeRange != null && message.hasOwnProperty("timeRange"))
                if (!$util.isInteger(message.timeRange))
                    return "timeRange: integer expected";
            return null;
        };

        /**
         * Creates a GetStatisticsArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.GetStatisticsArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.GetStatisticsArgs} GetStatisticsArgs
         */
        GetStatisticsArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.GetStatisticsArgs)
                return object;
            var message = new $root.pbCsms.GetStatisticsArgs();
            if (object.timeRange != null)
                message.timeRange = object.timeRange | 0;
            return message;
        };

        /**
         * Creates a plain object from a GetStatisticsArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.GetStatisticsArgs
         * @static
         * @param {pbCsms.GetStatisticsArgs} message GetStatisticsArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetStatisticsArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.timeRange = 0;
            if (message.timeRange != null && message.hasOwnProperty("timeRange"))
                object.timeRange = message.timeRange;
            return object;
        };

        /**
         * Converts this GetStatisticsArgs to JSON.
         * @function toJSON
         * @memberof pbCsms.GetStatisticsArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetStatisticsArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GetStatisticsArgs
         * @function getTypeUrl
         * @memberof pbCsms.GetStatisticsArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GetStatisticsArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.GetStatisticsArgs";
        };

        return GetStatisticsArgs;
    })();

    pbCsms.GetStatisticsReply = (function() {

        /**
         * Properties of a GetStatisticsReply.
         * @memberof pbCsms
         * @interface IGetStatisticsReply
         * @property {pbcommon.EnumCode|null} [code] GetStatisticsReply code
         * @property {string|null} [msg] GetStatisticsReply msg
         * @property {pbCsms.IStatistics|null} [data] GetStatisticsReply data
         */

        /**
         * Constructs a new GetStatisticsReply.
         * @memberof pbCsms
         * @classdesc Represents a GetStatisticsReply.
         * @implements IGetStatisticsReply
         * @constructor
         * @param {pbCsms.IGetStatisticsReply=} [properties] Properties to set
         */
        function GetStatisticsReply(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetStatisticsReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbCsms.GetStatisticsReply
         * @instance
         */
        GetStatisticsReply.prototype.code = 0;

        /**
         * GetStatisticsReply msg.
         * @member {string} msg
         * @memberof pbCsms.GetStatisticsReply
         * @instance
         */
        GetStatisticsReply.prototype.msg = "";

        /**
         * GetStatisticsReply data.
         * @member {pbCsms.IStatistics|null|undefined} data
         * @memberof pbCsms.GetStatisticsReply
         * @instance
         */
        GetStatisticsReply.prototype.data = null;

        /**
         * Creates a new GetStatisticsReply instance using the specified properties.
         * @function create
         * @memberof pbCsms.GetStatisticsReply
         * @static
         * @param {pbCsms.IGetStatisticsReply=} [properties] Properties to set
         * @returns {pbCsms.GetStatisticsReply} GetStatisticsReply instance
         */
        GetStatisticsReply.create = function create(properties) {
            return new GetStatisticsReply(properties);
        };

        /**
         * Encodes the specified GetStatisticsReply message. Does not implicitly {@link pbCsms.GetStatisticsReply.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.GetStatisticsReply
         * @static
         * @param {pbCsms.IGetStatisticsReply} message GetStatisticsReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetStatisticsReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                $root.pbCsms.Statistics.encode(message.data, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified GetStatisticsReply message, length delimited. Does not implicitly {@link pbCsms.GetStatisticsReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.GetStatisticsReply
         * @static
         * @param {pbCsms.IGetStatisticsReply} message GetStatisticsReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetStatisticsReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetStatisticsReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.GetStatisticsReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.GetStatisticsReply} GetStatisticsReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetStatisticsReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.GetStatisticsReply();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.int32();
                        break;
                    }
                case 2: {
                        message.msg = reader.string();
                        break;
                    }
                case 3: {
                        message.data = $root.pbCsms.Statistics.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GetStatisticsReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.GetStatisticsReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.GetStatisticsReply} GetStatisticsReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetStatisticsReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetStatisticsReply message.
         * @function verify
         * @memberof pbCsms.GetStatisticsReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetStatisticsReply.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.code != null && message.hasOwnProperty("code"))
                switch (message.code) {
                default:
                    return "code: enum value expected";
                case 0:
                case 200:
                case 403:
                case 500:
                case 501:
                case 502:
                case 503:
                case 504:
                case 505:
                case 511:
                case 1001:
                case 1002:
                case 1003:
                case 1004:
                case 2002:
                case 2003:
                case 2004:
                case 2005:
                case 2006:
                case 2007:
                case 2008:
                case 2009:
                case 2010:
                case 2011:
                case 2012:
                case 2013:
                case 2014:
                case 2015:
                case 3001:
                case 3002:
                case 3003:
                case 5001:
                case 5002:
                case 10001:
                case 10002:
                case 20001:
                case 20002:
                case 20003:
                    break;
                }
            if (message.msg != null && message.hasOwnProperty("msg"))
                if (!$util.isString(message.msg))
                    return "msg: string expected";
            if (message.data != null && message.hasOwnProperty("data")) {
                var error = $root.pbCsms.Statistics.verify(message.data);
                if (error)
                    return "data." + error;
            }
            return null;
        };

        /**
         * Creates a GetStatisticsReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.GetStatisticsReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.GetStatisticsReply} GetStatisticsReply
         */
        GetStatisticsReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.GetStatisticsReply)
                return object;
            var message = new $root.pbCsms.GetStatisticsReply();
            switch (object.code) {
            default:
                if (typeof object.code === "number") {
                    message.code = object.code;
                    break;
                }
                break;
            case "None":
            case 0:
                message.code = 0;
                break;
            case "Success":
            case 200:
                message.code = 200;
                break;
            case "Forbidden":
            case 403:
                message.code = 403;
                break;
            case "Fail":
            case 500:
                message.code = 500;
                break;
            case "Unknown":
            case 501:
                message.code = 501;
                break;
            case "Internal":
            case 502:
                message.code = 502;
                break;
            case "Invalid":
            case 503:
                message.code = 503;
                break;
            case "InvalidParam":
            case 504:
                message.code = 504;
                break;
            case "ParamError":
            case 505:
                message.code = 505;
                break;
            case "TooManyRequests":
            case 511:
                message.code = 511;
                break;
            case "FindError":
            case 1001:
                message.code = 1001;
                break;
            case "CreateError":
            case 1002:
                message.code = 1002;
                break;
            case "DeleteError":
            case 1003:
                message.code = 1003;
                break;
            case "UpdateError":
            case 1004:
                message.code = 1004;
                break;
            case "InvalidToken":
            case 2002:
                message.code = 2002;
                break;
            case "InvalidSign":
            case 2003:
                message.code = 2003;
                break;
            case "NotLogin":
            case 2004:
                message.code = 2004;
                break;
            case "LoginTimeout":
            case 2005:
                message.code = 2005;
                break;
            case "LoginError":
            case 2006:
                message.code = 2006;
                break;
            case "LoginForbidden":
            case 2007:
                message.code = 2007;
                break;
            case "LoginExpired":
            case 2008:
                message.code = 2008;
                break;
            case "LoginInvalid":
            case 2009:
                message.code = 2009;
                break;
            case "LoginInvalidPassword":
            case 2010:
                message.code = 2010;
                break;
            case "LoginInvalidUsername":
            case 2011:
                message.code = 2011;
                break;
            case "LoginInvalidEmail":
            case 2012:
                message.code = 2012;
                break;
            case "LoginInvalidPhone":
            case 2013:
                message.code = 2013;
                break;
            case "LoginInvalidUsernameOrEmail":
            case 2014:
                message.code = 2014;
                break;
            case "LoginSocketRepeat":
            case 2015:
                message.code = 2015;
                break;
            case "RoleIsNotExist":
            case 3001:
                message.code = 3001;
                break;
            case "UserIsExist":
            case 3002:
                message.code = 3002;
                break;
            case "UserIsBan":
            case 3003:
                message.code = 3003;
                break;
            case "TalkIsBan":
            case 5001:
                message.code = 5001;
                break;
            case "EnterRoomErr":
            case 5002:
                message.code = 5002;
                break;
            case "HalaChatNeedBuy":
            case 10001:
                message.code = 10001;
                break;
            case "HalaPriceOutRange":
            case 10002:
                message.code = 10002;
                break;
            case "GamePhaseNotMatch":
            case 20001:
                message.code = 20001;
                break;
            case "GameNotStarted":
            case 20002:
                message.code = 20002;
                break;
            case "InsufficientBalance":
            case 20003:
                message.code = 20003;
                break;
            }
            if (object.msg != null)
                message.msg = String(object.msg);
            if (object.data != null) {
                if (typeof object.data !== "object")
                    throw TypeError(".pbCsms.GetStatisticsReply.data: object expected");
                message.data = $root.pbCsms.Statistics.fromObject(object.data);
            }
            return message;
        };

        /**
         * Creates a plain object from a GetStatisticsReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.GetStatisticsReply
         * @static
         * @param {pbCsms.GetStatisticsReply} message GetStatisticsReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetStatisticsReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
                object.data = null;
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.data != null && message.hasOwnProperty("data"))
                object.data = $root.pbCsms.Statistics.toObject(message.data, options);
            return object;
        };

        /**
         * Converts this GetStatisticsReply to JSON.
         * @function toJSON
         * @memberof pbCsms.GetStatisticsReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetStatisticsReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GetStatisticsReply
         * @function getTypeUrl
         * @memberof pbCsms.GetStatisticsReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GetStatisticsReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.GetStatisticsReply";
        };

        return GetStatisticsReply;
    })();

    pbCsms.Statistics = (function() {

        /**
         * Properties of a Statistics.
         * @memberof pbCsms
         * @interface IStatistics
         * @property {number|null} [periodOrders] Statistics periodOrders
         * @property {number|null} [pendingCount] Statistics pendingCount
         * @property {number|null} [revenue] Statistics revenue
         * @property {number|null} [avgResponseMinutes] Statistics avgResponseMinutes
         * @property {Object.<string,number>|null} [statusCount] Statistics statusCount
         * @property {Array.<pbCsms.ITrendPoint>|null} [trend] Statistics trend
         */

        /**
         * Constructs a new Statistics.
         * @memberof pbCsms
         * @classdesc Represents a Statistics.
         * @implements IStatistics
         * @constructor
         * @param {pbCsms.IStatistics=} [properties] Properties to set
         */
        function Statistics(properties) {
            this.statusCount = {};
            this.trend = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Statistics periodOrders.
         * @member {number} periodOrders
         * @memberof pbCsms.Statistics
         * @instance
         */
        Statistics.prototype.periodOrders = 0;

        /**
         * Statistics pendingCount.
         * @member {number} pendingCount
         * @memberof pbCsms.Statistics
         * @instance
         */
        Statistics.prototype.pendingCount = 0;

        /**
         * Statistics revenue.
         * @member {number} revenue
         * @memberof pbCsms.Statistics
         * @instance
         */
        Statistics.prototype.revenue = 0;

        /**
         * Statistics avgResponseMinutes.
         * @member {number} avgResponseMinutes
         * @memberof pbCsms.Statistics
         * @instance
         */
        Statistics.prototype.avgResponseMinutes = 0;

        /**
         * Statistics statusCount.
         * @member {Object.<string,number>} statusCount
         * @memberof pbCsms.Statistics
         * @instance
         */
        Statistics.prototype.statusCount = $util.emptyObject;

        /**
         * Statistics trend.
         * @member {Array.<pbCsms.ITrendPoint>} trend
         * @memberof pbCsms.Statistics
         * @instance
         */
        Statistics.prototype.trend = $util.emptyArray;

        /**
         * Creates a new Statistics instance using the specified properties.
         * @function create
         * @memberof pbCsms.Statistics
         * @static
         * @param {pbCsms.IStatistics=} [properties] Properties to set
         * @returns {pbCsms.Statistics} Statistics instance
         */
        Statistics.create = function create(properties) {
            return new Statistics(properties);
        };

        /**
         * Encodes the specified Statistics message. Does not implicitly {@link pbCsms.Statistics.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.Statistics
         * @static
         * @param {pbCsms.IStatistics} message Statistics message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Statistics.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.periodOrders != null && Object.hasOwnProperty.call(message, "periodOrders"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.periodOrders);
            if (message.pendingCount != null && Object.hasOwnProperty.call(message, "pendingCount"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.pendingCount);
            if (message.revenue != null && Object.hasOwnProperty.call(message, "revenue"))
                writer.uint32(/* id 3, wireType 1 =*/25).double(message.revenue);
            if (message.avgResponseMinutes != null && Object.hasOwnProperty.call(message, "avgResponseMinutes"))
                writer.uint32(/* id 4, wireType 1 =*/33).double(message.avgResponseMinutes);
            if (message.statusCount != null && Object.hasOwnProperty.call(message, "statusCount"))
                for (var keys = Object.keys(message.statusCount), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 5, wireType 2 =*/42).fork().uint32(/* id 1, wireType 0 =*/8).int32(keys[i]).uint32(/* id 2, wireType 0 =*/16).int32(message.statusCount[keys[i]]).ldelim();
            if (message.trend != null && message.trend.length)
                for (var i = 0; i < message.trend.length; ++i)
                    $root.pbCsms.TrendPoint.encode(message.trend[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified Statistics message, length delimited. Does not implicitly {@link pbCsms.Statistics.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.Statistics
         * @static
         * @param {pbCsms.IStatistics} message Statistics message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Statistics.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Statistics message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.Statistics
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.Statistics} Statistics
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Statistics.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.Statistics(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.periodOrders = reader.int32();
                        break;
                    }
                case 2: {
                        message.pendingCount = reader.int32();
                        break;
                    }
                case 3: {
                        message.revenue = reader.double();
                        break;
                    }
                case 4: {
                        message.avgResponseMinutes = reader.double();
                        break;
                    }
                case 5: {
                        if (message.statusCount === $util.emptyObject)
                            message.statusCount = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = 0;
                        value = 0;
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.int32();
                                break;
                            case 2:
                                value = reader.int32();
                                break;
                            default:
                                reader.skipType(tag2 & 7);
                                break;
                            }
                        }
                        message.statusCount[key] = value;
                        break;
                    }
                case 6: {
                        if (!(message.trend && message.trend.length))
                            message.trend = [];
                        message.trend.push($root.pbCsms.TrendPoint.decode(reader, reader.uint32()));
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Statistics message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.Statistics
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.Statistics} Statistics
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Statistics.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Statistics message.
         * @function verify
         * @memberof pbCsms.Statistics
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Statistics.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.periodOrders != null && message.hasOwnProperty("periodOrders"))
                if (!$util.isInteger(message.periodOrders))
                    return "periodOrders: integer expected";
            if (message.pendingCount != null && message.hasOwnProperty("pendingCount"))
                if (!$util.isInteger(message.pendingCount))
                    return "pendingCount: integer expected";
            if (message.revenue != null && message.hasOwnProperty("revenue"))
                if (typeof message.revenue !== "number")
                    return "revenue: number expected";
            if (message.avgResponseMinutes != null && message.hasOwnProperty("avgResponseMinutes"))
                if (typeof message.avgResponseMinutes !== "number")
                    return "avgResponseMinutes: number expected";
            if (message.statusCount != null && message.hasOwnProperty("statusCount")) {
                if (!$util.isObject(message.statusCount))
                    return "statusCount: object expected";
                var key = Object.keys(message.statusCount);
                for (var i = 0; i < key.length; ++i) {
                    if (!$util.key32Re.test(key[i]))
                        return "statusCount: integer key{k:int32} expected";
                    if (!$util.isInteger(message.statusCount[key[i]]))
                        return "statusCount: integer{k:int32} expected";
                }
            }
            if (message.trend != null && message.hasOwnProperty("trend")) {
                if (!Array.isArray(message.trend))
                    return "trend: array expected";
                for (var i = 0; i < message.trend.length; ++i) {
                    var error = $root.pbCsms.TrendPoint.verify(message.trend[i]);
                    if (error)
                        return "trend." + error;
                }
            }
            return null;
        };

        /**
         * Creates a Statistics message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.Statistics
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.Statistics} Statistics
         */
        Statistics.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.Statistics)
                return object;
            var message = new $root.pbCsms.Statistics();
            if (object.periodOrders != null)
                message.periodOrders = object.periodOrders | 0;
            if (object.pendingCount != null)
                message.pendingCount = object.pendingCount | 0;
            if (object.revenue != null)
                message.revenue = Number(object.revenue);
            if (object.avgResponseMinutes != null)
                message.avgResponseMinutes = Number(object.avgResponseMinutes);
            if (object.statusCount) {
                if (typeof object.statusCount !== "object")
                    throw TypeError(".pbCsms.Statistics.statusCount: object expected");
                message.statusCount = {};
                for (var keys = Object.keys(object.statusCount), i = 0; i < keys.length; ++i)
                    message.statusCount[keys[i]] = object.statusCount[keys[i]] | 0;
            }
            if (object.trend) {
                if (!Array.isArray(object.trend))
                    throw TypeError(".pbCsms.Statistics.trend: array expected");
                message.trend = [];
                for (var i = 0; i < object.trend.length; ++i) {
                    if (typeof object.trend[i] !== "object")
                        throw TypeError(".pbCsms.Statistics.trend: object expected");
                    message.trend[i] = $root.pbCsms.TrendPoint.fromObject(object.trend[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a Statistics message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.Statistics
         * @static
         * @param {pbCsms.Statistics} message Statistics
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Statistics.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.trend = [];
            if (options.objects || options.defaults)
                object.statusCount = {};
            if (options.defaults) {
                object.periodOrders = 0;
                object.pendingCount = 0;
                object.revenue = 0;
                object.avgResponseMinutes = 0;
            }
            if (message.periodOrders != null && message.hasOwnProperty("periodOrders"))
                object.periodOrders = message.periodOrders;
            if (message.pendingCount != null && message.hasOwnProperty("pendingCount"))
                object.pendingCount = message.pendingCount;
            if (message.revenue != null && message.hasOwnProperty("revenue"))
                object.revenue = options.json && !isFinite(message.revenue) ? String(message.revenue) : message.revenue;
            if (message.avgResponseMinutes != null && message.hasOwnProperty("avgResponseMinutes"))
                object.avgResponseMinutes = options.json && !isFinite(message.avgResponseMinutes) ? String(message.avgResponseMinutes) : message.avgResponseMinutes;
            var keys2;
            if (message.statusCount && (keys2 = Object.keys(message.statusCount)).length) {
                object.statusCount = {};
                for (var j = 0; j < keys2.length; ++j)
                    object.statusCount[keys2[j]] = message.statusCount[keys2[j]];
            }
            if (message.trend && message.trend.length) {
                object.trend = [];
                for (var j = 0; j < message.trend.length; ++j)
                    object.trend[j] = $root.pbCsms.TrendPoint.toObject(message.trend[j], options);
            }
            return object;
        };

        /**
         * Converts this Statistics to JSON.
         * @function toJSON
         * @memberof pbCsms.Statistics
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Statistics.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for Statistics
         * @function getTypeUrl
         * @memberof pbCsms.Statistics
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Statistics.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.Statistics";
        };

        return Statistics;
    })();

    pbCsms.TrendPoint = (function() {

        /**
         * Properties of a TrendPoint.
         * @memberof pbCsms
         * @interface ITrendPoint
         * @property {string|null} [label] TrendPoint label
         * @property {number|null} [value] TrendPoint value
         */

        /**
         * Constructs a new TrendPoint.
         * @memberof pbCsms
         * @classdesc Represents a TrendPoint.
         * @implements ITrendPoint
         * @constructor
         * @param {pbCsms.ITrendPoint=} [properties] Properties to set
         */
        function TrendPoint(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TrendPoint label.
         * @member {string} label
         * @memberof pbCsms.TrendPoint
         * @instance
         */
        TrendPoint.prototype.label = "";

        /**
         * TrendPoint value.
         * @member {number} value
         * @memberof pbCsms.TrendPoint
         * @instance
         */
        TrendPoint.prototype.value = 0;

        /**
         * Creates a new TrendPoint instance using the specified properties.
         * @function create
         * @memberof pbCsms.TrendPoint
         * @static
         * @param {pbCsms.ITrendPoint=} [properties] Properties to set
         * @returns {pbCsms.TrendPoint} TrendPoint instance
         */
        TrendPoint.create = function create(properties) {
            return new TrendPoint(properties);
        };

        /**
         * Encodes the specified TrendPoint message. Does not implicitly {@link pbCsms.TrendPoint.verify|verify} messages.
         * @function encode
         * @memberof pbCsms.TrendPoint
         * @static
         * @param {pbCsms.ITrendPoint} message TrendPoint message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TrendPoint.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.label != null && Object.hasOwnProperty.call(message, "label"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.label);
            if (message.value != null && Object.hasOwnProperty.call(message, "value"))
                writer.uint32(/* id 2, wireType 1 =*/17).double(message.value);
            return writer;
        };

        /**
         * Encodes the specified TrendPoint message, length delimited. Does not implicitly {@link pbCsms.TrendPoint.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbCsms.TrendPoint
         * @static
         * @param {pbCsms.ITrendPoint} message TrendPoint message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TrendPoint.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TrendPoint message from the specified reader or buffer.
         * @function decode
         * @memberof pbCsms.TrendPoint
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbCsms.TrendPoint} TrendPoint
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TrendPoint.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbCsms.TrendPoint();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.label = reader.string();
                        break;
                    }
                case 2: {
                        message.value = reader.double();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TrendPoint message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbCsms.TrendPoint
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbCsms.TrendPoint} TrendPoint
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TrendPoint.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TrendPoint message.
         * @function verify
         * @memberof pbCsms.TrendPoint
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TrendPoint.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.label != null && message.hasOwnProperty("label"))
                if (!$util.isString(message.label))
                    return "label: string expected";
            if (message.value != null && message.hasOwnProperty("value"))
                if (typeof message.value !== "number")
                    return "value: number expected";
            return null;
        };

        /**
         * Creates a TrendPoint message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbCsms.TrendPoint
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbCsms.TrendPoint} TrendPoint
         */
        TrendPoint.fromObject = function fromObject(object) {
            if (object instanceof $root.pbCsms.TrendPoint)
                return object;
            var message = new $root.pbCsms.TrendPoint();
            if (object.label != null)
                message.label = String(object.label);
            if (object.value != null)
                message.value = Number(object.value);
            return message;
        };

        /**
         * Creates a plain object from a TrendPoint message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbCsms.TrendPoint
         * @static
         * @param {pbCsms.TrendPoint} message TrendPoint
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TrendPoint.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.label = "";
                object.value = 0;
            }
            if (message.label != null && message.hasOwnProperty("label"))
                object.label = message.label;
            if (message.value != null && message.hasOwnProperty("value"))
                object.value = options.json && !isFinite(message.value) ? String(message.value) : message.value;
            return object;
        };

        /**
         * Converts this TrendPoint to JSON.
         * @function toJSON
         * @memberof pbCsms.TrendPoint
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TrendPoint.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TrendPoint
         * @function getTypeUrl
         * @memberof pbCsms.TrendPoint
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TrendPoint.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbCsms.TrendPoint";
        };

        return TrendPoint;
    })();

    return pbCsms;
})();

module.exports = $root;
