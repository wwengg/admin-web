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

$root.pbarticle = (function() {

    /**
     * Namespace pbarticle.
     * @exports pbarticle
     * @namespace
     */
    var pbarticle = {};

    pbarticle.ArticleModel = (function() {

        /**
         * Properties of an ArticleModel.
         * @memberof pbarticle
         * @interface IArticleModel
         * @property {number|Long|null} [id] ArticleModel id
         * @property {string|null} [createdAt] ArticleModel createdAt
         * @property {string|null} [updatedAt] ArticleModel updatedAt
         * @property {number|Long|null} [userId] ArticleModel userId
         * @property {number|Long|null} [categoryId] ArticleModel categoryId
         * @property {string|null} [title] ArticleModel title
         * @property {string|null} [slug] ArticleModel slug
         * @property {string|null} [description] ArticleModel description
         * @property {string|null} [content] ArticleModel content
         * @property {string|null} [coverImage] ArticleModel coverImage
         * @property {pbarticle.ArticleStatus|null} [status] ArticleModel status
         * @property {pbarticle.ArticleType|null} [type] ArticleModel type
         * @property {number|Long|null} [viewCount] ArticleModel viewCount
         * @property {number|Long|null} [likeCount] ArticleModel likeCount
         * @property {number|Long|null} [commentCount] ArticleModel commentCount
         * @property {number|Long|null} [favoriteCount] ArticleModel favoriteCount
         * @property {string|null} [keywaords] ArticleModel keywaords
         * @property {string|null} [seoDec] ArticleModel seoDec
         * @property {string|null} [sourceUrl] ArticleModel sourceUrl
         * @property {boolean|null} [isFeatured] ArticleModel isFeatured
         * @property {boolean|null} [isTop] ArticleModel isTop
         * @property {boolean|null} [allowComment] ArticleModel allowComment
         * @property {string|null} [publishedAt] ArticleModel publishedAt
         */

        /**
         * Constructs a new ArticleModel.
         * @memberof pbarticle
         * @classdesc Represents an ArticleModel.
         * @implements IArticleModel
         * @constructor
         * @param {pbarticle.IArticleModel=} [properties] Properties to set
         */
        function ArticleModel(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ArticleModel id.
         * @member {number|Long} id
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleModel createdAt.
         * @member {string} createdAt
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.createdAt = "";

        /**
         * ArticleModel updatedAt.
         * @member {string} updatedAt
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.updatedAt = "";

        /**
         * ArticleModel userId.
         * @member {number|Long} userId
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleModel categoryId.
         * @member {number|Long} categoryId
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.categoryId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleModel title.
         * @member {string} title
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.title = "";

        /**
         * ArticleModel slug.
         * @member {string} slug
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.slug = "";

        /**
         * ArticleModel description.
         * @member {string} description
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.description = "";

        /**
         * ArticleModel content.
         * @member {string} content
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.content = "";

        /**
         * ArticleModel coverImage.
         * @member {string} coverImage
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.coverImage = "";

        /**
         * ArticleModel status.
         * @member {pbarticle.ArticleStatus} status
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.status = 0;

        /**
         * ArticleModel type.
         * @member {pbarticle.ArticleType} type
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.type = 0;

        /**
         * ArticleModel viewCount.
         * @member {number|Long} viewCount
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.viewCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleModel likeCount.
         * @member {number|Long} likeCount
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.likeCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleModel commentCount.
         * @member {number|Long} commentCount
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.commentCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleModel favoriteCount.
         * @member {number|Long} favoriteCount
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.favoriteCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleModel keywaords.
         * @member {string} keywaords
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.keywaords = "";

        /**
         * ArticleModel seoDec.
         * @member {string} seoDec
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.seoDec = "";

        /**
         * ArticleModel sourceUrl.
         * @member {string} sourceUrl
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.sourceUrl = "";

        /**
         * ArticleModel isFeatured.
         * @member {boolean} isFeatured
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.isFeatured = false;

        /**
         * ArticleModel isTop.
         * @member {boolean} isTop
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.isTop = false;

        /**
         * ArticleModel allowComment.
         * @member {boolean} allowComment
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.allowComment = false;

        /**
         * ArticleModel publishedAt.
         * @member {string} publishedAt
         * @memberof pbarticle.ArticleModel
         * @instance
         */
        ArticleModel.prototype.publishedAt = "";

        /**
         * Creates a new ArticleModel instance using the specified properties.
         * @function create
         * @memberof pbarticle.ArticleModel
         * @static
         * @param {pbarticle.IArticleModel=} [properties] Properties to set
         * @returns {pbarticle.ArticleModel} ArticleModel instance
         */
        ArticleModel.create = function create(properties) {
            return new ArticleModel(properties);
        };

        /**
         * Encodes the specified ArticleModel message. Does not implicitly {@link pbarticle.ArticleModel.verify|verify} messages.
         * @function encode
         * @memberof pbarticle.ArticleModel
         * @static
         * @param {pbarticle.IArticleModel} message ArticleModel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ArticleModel.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.createdAt != null && Object.hasOwnProperty.call(message, "createdAt"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.createdAt);
            if (message.updatedAt != null && Object.hasOwnProperty.call(message, "updatedAt"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.updatedAt);
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.userId);
            if (message.categoryId != null && Object.hasOwnProperty.call(message, "categoryId"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.categoryId);
            if (message.title != null && Object.hasOwnProperty.call(message, "title"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.title);
            if (message.slug != null && Object.hasOwnProperty.call(message, "slug"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.slug);
            if (message.description != null && Object.hasOwnProperty.call(message, "description"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.description);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 9, wireType 2 =*/74).string(message.content);
            if (message.coverImage != null && Object.hasOwnProperty.call(message, "coverImage"))
                writer.uint32(/* id 10, wireType 2 =*/82).string(message.coverImage);
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 11, wireType 0 =*/88).int32(message.status);
            if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                writer.uint32(/* id 12, wireType 0 =*/96).int32(message.type);
            if (message.viewCount != null && Object.hasOwnProperty.call(message, "viewCount"))
                writer.uint32(/* id 13, wireType 0 =*/104).int64(message.viewCount);
            if (message.likeCount != null && Object.hasOwnProperty.call(message, "likeCount"))
                writer.uint32(/* id 14, wireType 0 =*/112).int64(message.likeCount);
            if (message.commentCount != null && Object.hasOwnProperty.call(message, "commentCount"))
                writer.uint32(/* id 15, wireType 0 =*/120).int64(message.commentCount);
            if (message.favoriteCount != null && Object.hasOwnProperty.call(message, "favoriteCount"))
                writer.uint32(/* id 16, wireType 0 =*/128).int64(message.favoriteCount);
            if (message.keywaords != null && Object.hasOwnProperty.call(message, "keywaords"))
                writer.uint32(/* id 17, wireType 2 =*/138).string(message.keywaords);
            if (message.seoDec != null && Object.hasOwnProperty.call(message, "seoDec"))
                writer.uint32(/* id 18, wireType 2 =*/146).string(message.seoDec);
            if (message.sourceUrl != null && Object.hasOwnProperty.call(message, "sourceUrl"))
                writer.uint32(/* id 19, wireType 2 =*/154).string(message.sourceUrl);
            if (message.isFeatured != null && Object.hasOwnProperty.call(message, "isFeatured"))
                writer.uint32(/* id 20, wireType 0 =*/160).bool(message.isFeatured);
            if (message.isTop != null && Object.hasOwnProperty.call(message, "isTop"))
                writer.uint32(/* id 21, wireType 0 =*/168).bool(message.isTop);
            if (message.allowComment != null && Object.hasOwnProperty.call(message, "allowComment"))
                writer.uint32(/* id 22, wireType 0 =*/176).bool(message.allowComment);
            if (message.publishedAt != null && Object.hasOwnProperty.call(message, "publishedAt"))
                writer.uint32(/* id 23, wireType 2 =*/186).string(message.publishedAt);
            return writer;
        };

        /**
         * Encodes the specified ArticleModel message, length delimited. Does not implicitly {@link pbarticle.ArticleModel.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticle.ArticleModel
         * @static
         * @param {pbarticle.IArticleModel} message ArticleModel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ArticleModel.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an ArticleModel message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticle.ArticleModel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticle.ArticleModel} ArticleModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ArticleModel.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticle.ArticleModel();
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
                case 4: {
                        message.userId = reader.int64();
                        break;
                    }
                case 5: {
                        message.categoryId = reader.int64();
                        break;
                    }
                case 6: {
                        message.title = reader.string();
                        break;
                    }
                case 7: {
                        message.slug = reader.string();
                        break;
                    }
                case 8: {
                        message.description = reader.string();
                        break;
                    }
                case 9: {
                        message.content = reader.string();
                        break;
                    }
                case 10: {
                        message.coverImage = reader.string();
                        break;
                    }
                case 11: {
                        message.status = reader.int32();
                        break;
                    }
                case 12: {
                        message.type = reader.int32();
                        break;
                    }
                case 13: {
                        message.viewCount = reader.int64();
                        break;
                    }
                case 14: {
                        message.likeCount = reader.int64();
                        break;
                    }
                case 15: {
                        message.commentCount = reader.int64();
                        break;
                    }
                case 16: {
                        message.favoriteCount = reader.int64();
                        break;
                    }
                case 17: {
                        message.keywaords = reader.string();
                        break;
                    }
                case 18: {
                        message.seoDec = reader.string();
                        break;
                    }
                case 19: {
                        message.sourceUrl = reader.string();
                        break;
                    }
                case 20: {
                        message.isFeatured = reader.bool();
                        break;
                    }
                case 21: {
                        message.isTop = reader.bool();
                        break;
                    }
                case 22: {
                        message.allowComment = reader.bool();
                        break;
                    }
                case 23: {
                        message.publishedAt = reader.string();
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
         * Decodes an ArticleModel message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticle.ArticleModel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticle.ArticleModel} ArticleModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ArticleModel.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an ArticleModel message.
         * @function verify
         * @memberof pbarticle.ArticleModel
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ArticleModel.verify = function verify(message) {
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
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.categoryId != null && message.hasOwnProperty("categoryId"))
                if (!$util.isInteger(message.categoryId) && !(message.categoryId && $util.isInteger(message.categoryId.low) && $util.isInteger(message.categoryId.high)))
                    return "categoryId: integer|Long expected";
            if (message.title != null && message.hasOwnProperty("title"))
                if (!$util.isString(message.title))
                    return "title: string expected";
            if (message.slug != null && message.hasOwnProperty("slug"))
                if (!$util.isString(message.slug))
                    return "slug: string expected";
            if (message.description != null && message.hasOwnProperty("description"))
                if (!$util.isString(message.description))
                    return "description: string expected";
            if (message.content != null && message.hasOwnProperty("content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.coverImage != null && message.hasOwnProperty("coverImage"))
                if (!$util.isString(message.coverImage))
                    return "coverImage: string expected";
            if (message.status != null && message.hasOwnProperty("status"))
                switch (message.status) {
                default:
                    return "status: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.type != null && message.hasOwnProperty("type"))
                switch (message.type) {
                default:
                    return "type: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.viewCount != null && message.hasOwnProperty("viewCount"))
                if (!$util.isInteger(message.viewCount) && !(message.viewCount && $util.isInteger(message.viewCount.low) && $util.isInteger(message.viewCount.high)))
                    return "viewCount: integer|Long expected";
            if (message.likeCount != null && message.hasOwnProperty("likeCount"))
                if (!$util.isInteger(message.likeCount) && !(message.likeCount && $util.isInteger(message.likeCount.low) && $util.isInteger(message.likeCount.high)))
                    return "likeCount: integer|Long expected";
            if (message.commentCount != null && message.hasOwnProperty("commentCount"))
                if (!$util.isInteger(message.commentCount) && !(message.commentCount && $util.isInteger(message.commentCount.low) && $util.isInteger(message.commentCount.high)))
                    return "commentCount: integer|Long expected";
            if (message.favoriteCount != null && message.hasOwnProperty("favoriteCount"))
                if (!$util.isInteger(message.favoriteCount) && !(message.favoriteCount && $util.isInteger(message.favoriteCount.low) && $util.isInteger(message.favoriteCount.high)))
                    return "favoriteCount: integer|Long expected";
            if (message.keywaords != null && message.hasOwnProperty("keywaords"))
                if (!$util.isString(message.keywaords))
                    return "keywaords: string expected";
            if (message.seoDec != null && message.hasOwnProperty("seoDec"))
                if (!$util.isString(message.seoDec))
                    return "seoDec: string expected";
            if (message.sourceUrl != null && message.hasOwnProperty("sourceUrl"))
                if (!$util.isString(message.sourceUrl))
                    return "sourceUrl: string expected";
            if (message.isFeatured != null && message.hasOwnProperty("isFeatured"))
                if (typeof message.isFeatured !== "boolean")
                    return "isFeatured: boolean expected";
            if (message.isTop != null && message.hasOwnProperty("isTop"))
                if (typeof message.isTop !== "boolean")
                    return "isTop: boolean expected";
            if (message.allowComment != null && message.hasOwnProperty("allowComment"))
                if (typeof message.allowComment !== "boolean")
                    return "allowComment: boolean expected";
            if (message.publishedAt != null && message.hasOwnProperty("publishedAt"))
                if (!$util.isString(message.publishedAt))
                    return "publishedAt: string expected";
            return null;
        };

        /**
         * Creates an ArticleModel message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticle.ArticleModel
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticle.ArticleModel} ArticleModel
         */
        ArticleModel.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticle.ArticleModel)
                return object;
            var message = new $root.pbarticle.ArticleModel();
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
            if (object.userId != null)
                if ($util.Long)
                    (message.userId = $util.Long.fromValue(object.userId)).unsigned = false;
                else if (typeof object.userId === "string")
                    message.userId = parseInt(object.userId, 10);
                else if (typeof object.userId === "number")
                    message.userId = object.userId;
                else if (typeof object.userId === "object")
                    message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber();
            if (object.categoryId != null)
                if ($util.Long)
                    (message.categoryId = $util.Long.fromValue(object.categoryId)).unsigned = false;
                else if (typeof object.categoryId === "string")
                    message.categoryId = parseInt(object.categoryId, 10);
                else if (typeof object.categoryId === "number")
                    message.categoryId = object.categoryId;
                else if (typeof object.categoryId === "object")
                    message.categoryId = new $util.LongBits(object.categoryId.low >>> 0, object.categoryId.high >>> 0).toNumber();
            if (object.title != null)
                message.title = String(object.title);
            if (object.slug != null)
                message.slug = String(object.slug);
            if (object.description != null)
                message.description = String(object.description);
            if (object.content != null)
                message.content = String(object.content);
            if (object.coverImage != null)
                message.coverImage = String(object.coverImage);
            switch (object.status) {
            default:
                if (typeof object.status === "number") {
                    message.status = object.status;
                    break;
                }
                break;
            case "Public":
            case 0:
                message.status = 0;
                break;
            case "Private":
            case 1:
                message.status = 1;
                break;
            case "Draft":
            case 2:
                message.status = 2;
                break;
            }
            switch (object.type) {
            default:
                if (typeof object.type === "number") {
                    message.type = object.type;
                    break;
                }
                break;
            case "ORIGINAL":
            case 0:
                message.type = 0;
                break;
            case "REPRINT":
            case 1:
                message.type = 1;
                break;
            case "TRANSLATE":
            case 2:
                message.type = 2;
                break;
            }
            if (object.viewCount != null)
                if ($util.Long)
                    (message.viewCount = $util.Long.fromValue(object.viewCount)).unsigned = false;
                else if (typeof object.viewCount === "string")
                    message.viewCount = parseInt(object.viewCount, 10);
                else if (typeof object.viewCount === "number")
                    message.viewCount = object.viewCount;
                else if (typeof object.viewCount === "object")
                    message.viewCount = new $util.LongBits(object.viewCount.low >>> 0, object.viewCount.high >>> 0).toNumber();
            if (object.likeCount != null)
                if ($util.Long)
                    (message.likeCount = $util.Long.fromValue(object.likeCount)).unsigned = false;
                else if (typeof object.likeCount === "string")
                    message.likeCount = parseInt(object.likeCount, 10);
                else if (typeof object.likeCount === "number")
                    message.likeCount = object.likeCount;
                else if (typeof object.likeCount === "object")
                    message.likeCount = new $util.LongBits(object.likeCount.low >>> 0, object.likeCount.high >>> 0).toNumber();
            if (object.commentCount != null)
                if ($util.Long)
                    (message.commentCount = $util.Long.fromValue(object.commentCount)).unsigned = false;
                else if (typeof object.commentCount === "string")
                    message.commentCount = parseInt(object.commentCount, 10);
                else if (typeof object.commentCount === "number")
                    message.commentCount = object.commentCount;
                else if (typeof object.commentCount === "object")
                    message.commentCount = new $util.LongBits(object.commentCount.low >>> 0, object.commentCount.high >>> 0).toNumber();
            if (object.favoriteCount != null)
                if ($util.Long)
                    (message.favoriteCount = $util.Long.fromValue(object.favoriteCount)).unsigned = false;
                else if (typeof object.favoriteCount === "string")
                    message.favoriteCount = parseInt(object.favoriteCount, 10);
                else if (typeof object.favoriteCount === "number")
                    message.favoriteCount = object.favoriteCount;
                else if (typeof object.favoriteCount === "object")
                    message.favoriteCount = new $util.LongBits(object.favoriteCount.low >>> 0, object.favoriteCount.high >>> 0).toNumber();
            if (object.keywaords != null)
                message.keywaords = String(object.keywaords);
            if (object.seoDec != null)
                message.seoDec = String(object.seoDec);
            if (object.sourceUrl != null)
                message.sourceUrl = String(object.sourceUrl);
            if (object.isFeatured != null)
                message.isFeatured = Boolean(object.isFeatured);
            if (object.isTop != null)
                message.isTop = Boolean(object.isTop);
            if (object.allowComment != null)
                message.allowComment = Boolean(object.allowComment);
            if (object.publishedAt != null)
                message.publishedAt = String(object.publishedAt);
            return message;
        };

        /**
         * Creates a plain object from an ArticleModel message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticle.ArticleModel
         * @static
         * @param {pbarticle.ArticleModel} message ArticleModel
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ArticleModel.toObject = function toObject(message, options) {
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
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.userId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.userId = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.categoryId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.categoryId = options.longs === String ? "0" : 0;
                object.title = "";
                object.slug = "";
                object.description = "";
                object.content = "";
                object.coverImage = "";
                object.status = options.enums === String ? "Public" : 0;
                object.type = options.enums === String ? "ORIGINAL" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.viewCount = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.viewCount = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.likeCount = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.likeCount = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.commentCount = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.commentCount = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.favoriteCount = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.favoriteCount = options.longs === String ? "0" : 0;
                object.keywaords = "";
                object.seoDec = "";
                object.sourceUrl = "";
                object.isFeatured = false;
                object.isTop = false;
                object.allowComment = false;
                object.publishedAt = "";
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
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (typeof message.userId === "number")
                    object.userId = options.longs === String ? String(message.userId) : message.userId;
                else
                    object.userId = options.longs === String ? $util.Long.prototype.toString.call(message.userId) : options.longs === Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber() : message.userId;
            if (message.categoryId != null && message.hasOwnProperty("categoryId"))
                if (typeof message.categoryId === "number")
                    object.categoryId = options.longs === String ? String(message.categoryId) : message.categoryId;
                else
                    object.categoryId = options.longs === String ? $util.Long.prototype.toString.call(message.categoryId) : options.longs === Number ? new $util.LongBits(message.categoryId.low >>> 0, message.categoryId.high >>> 0).toNumber() : message.categoryId;
            if (message.title != null && message.hasOwnProperty("title"))
                object.title = message.title;
            if (message.slug != null && message.hasOwnProperty("slug"))
                object.slug = message.slug;
            if (message.description != null && message.hasOwnProperty("description"))
                object.description = message.description;
            if (message.content != null && message.hasOwnProperty("content"))
                object.content = message.content;
            if (message.coverImage != null && message.hasOwnProperty("coverImage"))
                object.coverImage = message.coverImage;
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = options.enums === String ? $root.pbarticle.ArticleStatus[message.status] === undefined ? message.status : $root.pbarticle.ArticleStatus[message.status] : message.status;
            if (message.type != null && message.hasOwnProperty("type"))
                object.type = options.enums === String ? $root.pbarticle.ArticleType[message.type] === undefined ? message.type : $root.pbarticle.ArticleType[message.type] : message.type;
            if (message.viewCount != null && message.hasOwnProperty("viewCount"))
                if (typeof message.viewCount === "number")
                    object.viewCount = options.longs === String ? String(message.viewCount) : message.viewCount;
                else
                    object.viewCount = options.longs === String ? $util.Long.prototype.toString.call(message.viewCount) : options.longs === Number ? new $util.LongBits(message.viewCount.low >>> 0, message.viewCount.high >>> 0).toNumber() : message.viewCount;
            if (message.likeCount != null && message.hasOwnProperty("likeCount"))
                if (typeof message.likeCount === "number")
                    object.likeCount = options.longs === String ? String(message.likeCount) : message.likeCount;
                else
                    object.likeCount = options.longs === String ? $util.Long.prototype.toString.call(message.likeCount) : options.longs === Number ? new $util.LongBits(message.likeCount.low >>> 0, message.likeCount.high >>> 0).toNumber() : message.likeCount;
            if (message.commentCount != null && message.hasOwnProperty("commentCount"))
                if (typeof message.commentCount === "number")
                    object.commentCount = options.longs === String ? String(message.commentCount) : message.commentCount;
                else
                    object.commentCount = options.longs === String ? $util.Long.prototype.toString.call(message.commentCount) : options.longs === Number ? new $util.LongBits(message.commentCount.low >>> 0, message.commentCount.high >>> 0).toNumber() : message.commentCount;
            if (message.favoriteCount != null && message.hasOwnProperty("favoriteCount"))
                if (typeof message.favoriteCount === "number")
                    object.favoriteCount = options.longs === String ? String(message.favoriteCount) : message.favoriteCount;
                else
                    object.favoriteCount = options.longs === String ? $util.Long.prototype.toString.call(message.favoriteCount) : options.longs === Number ? new $util.LongBits(message.favoriteCount.low >>> 0, message.favoriteCount.high >>> 0).toNumber() : message.favoriteCount;
            if (message.keywaords != null && message.hasOwnProperty("keywaords"))
                object.keywaords = message.keywaords;
            if (message.seoDec != null && message.hasOwnProperty("seoDec"))
                object.seoDec = message.seoDec;
            if (message.sourceUrl != null && message.hasOwnProperty("sourceUrl"))
                object.sourceUrl = message.sourceUrl;
            if (message.isFeatured != null && message.hasOwnProperty("isFeatured"))
                object.isFeatured = message.isFeatured;
            if (message.isTop != null && message.hasOwnProperty("isTop"))
                object.isTop = message.isTop;
            if (message.allowComment != null && message.hasOwnProperty("allowComment"))
                object.allowComment = message.allowComment;
            if (message.publishedAt != null && message.hasOwnProperty("publishedAt"))
                object.publishedAt = message.publishedAt;
            return object;
        };

        /**
         * Converts this ArticleModel to JSON.
         * @function toJSON
         * @memberof pbarticle.ArticleModel
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ArticleModel.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ArticleModel
         * @function getTypeUrl
         * @memberof pbarticle.ArticleModel
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ArticleModel.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticle.ArticleModel";
        };

        return ArticleModel;
    })();

    /**
     * ArticleType enum.
     * @name pbarticle.ArticleType
     * @enum {number}
     * @property {number} ORIGINAL=0 ORIGINAL value
     * @property {number} REPRINT=1 REPRINT value
     * @property {number} TRANSLATE=2 TRANSLATE value
     */
    pbarticle.ArticleType = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "ORIGINAL"] = 0;
        values[valuesById[1] = "REPRINT"] = 1;
        values[valuesById[2] = "TRANSLATE"] = 2;
        return values;
    })();

    /**
     * ArticleStatus enum.
     * @name pbarticle.ArticleStatus
     * @enum {number}
     * @property {number} Public=0 Public value
     * @property {number} Private=1 Private value
     * @property {number} Draft=2 Draft value
     */
    pbarticle.ArticleStatus = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "Public"] = 0;
        values[valuesById[1] = "Private"] = 1;
        values[valuesById[2] = "Draft"] = 2;
        return values;
    })();

    pbarticle.FindArticleArgs = (function() {

        /**
         * Properties of a FindArticleArgs.
         * @memberof pbarticle
         * @interface IFindArticleArgs
         * @property {pbcommon.IPageInfo|null} [pageInfo] FindArticleArgs pageInfo
         * @property {pbarticle.IArticleModel|null} [query] FindArticleArgs query
         */

        /**
         * Constructs a new FindArticleArgs.
         * @memberof pbarticle
         * @classdesc Represents a FindArticleArgs.
         * @implements IFindArticleArgs
         * @constructor
         * @param {pbarticle.IFindArticleArgs=} [properties] Properties to set
         */
        function FindArticleArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindArticleArgs pageInfo.
         * @member {pbcommon.IPageInfo|null|undefined} pageInfo
         * @memberof pbarticle.FindArticleArgs
         * @instance
         */
        FindArticleArgs.prototype.pageInfo = null;

        /**
         * FindArticleArgs query.
         * @member {pbarticle.IArticleModel|null|undefined} query
         * @memberof pbarticle.FindArticleArgs
         * @instance
         */
        FindArticleArgs.prototype.query = null;

        /**
         * Creates a new FindArticleArgs instance using the specified properties.
         * @function create
         * @memberof pbarticle.FindArticleArgs
         * @static
         * @param {pbarticle.IFindArticleArgs=} [properties] Properties to set
         * @returns {pbarticle.FindArticleArgs} FindArticleArgs instance
         */
        FindArticleArgs.create = function create(properties) {
            return new FindArticleArgs(properties);
        };

        /**
         * Encodes the specified FindArticleArgs message. Does not implicitly {@link pbarticle.FindArticleArgs.verify|verify} messages.
         * @function encode
         * @memberof pbarticle.FindArticleArgs
         * @static
         * @param {pbarticle.IFindArticleArgs} message FindArticleArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindArticleArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.pageInfo != null && Object.hasOwnProperty.call(message, "pageInfo"))
                $root.pbcommon.PageInfo.encode(message.pageInfo, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.query != null && Object.hasOwnProperty.call(message, "query"))
                $root.pbarticle.ArticleModel.encode(message.query, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified FindArticleArgs message, length delimited. Does not implicitly {@link pbarticle.FindArticleArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticle.FindArticleArgs
         * @static
         * @param {pbarticle.IFindArticleArgs} message FindArticleArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindArticleArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindArticleArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticle.FindArticleArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticle.FindArticleArgs} FindArticleArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindArticleArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticle.FindArticleArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.pageInfo = $root.pbcommon.PageInfo.decode(reader, reader.uint32());
                        break;
                    }
                case 2: {
                        message.query = $root.pbarticle.ArticleModel.decode(reader, reader.uint32());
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
         * Decodes a FindArticleArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticle.FindArticleArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticle.FindArticleArgs} FindArticleArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindArticleArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindArticleArgs message.
         * @function verify
         * @memberof pbarticle.FindArticleArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindArticleArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.pageInfo != null && message.hasOwnProperty("pageInfo")) {
                var error = $root.pbcommon.PageInfo.verify(message.pageInfo);
                if (error)
                    return "pageInfo." + error;
            }
            if (message.query != null && message.hasOwnProperty("query")) {
                var error = $root.pbarticle.ArticleModel.verify(message.query);
                if (error)
                    return "query." + error;
            }
            return null;
        };

        /**
         * Creates a FindArticleArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticle.FindArticleArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticle.FindArticleArgs} FindArticleArgs
         */
        FindArticleArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticle.FindArticleArgs)
                return object;
            var message = new $root.pbarticle.FindArticleArgs();
            if (object.pageInfo != null) {
                if (typeof object.pageInfo !== "object")
                    throw TypeError(".pbarticle.FindArticleArgs.pageInfo: object expected");
                message.pageInfo = $root.pbcommon.PageInfo.fromObject(object.pageInfo);
            }
            if (object.query != null) {
                if (typeof object.query !== "object")
                    throw TypeError(".pbarticle.FindArticleArgs.query: object expected");
                message.query = $root.pbarticle.ArticleModel.fromObject(object.query);
            }
            return message;
        };

        /**
         * Creates a plain object from a FindArticleArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticle.FindArticleArgs
         * @static
         * @param {pbarticle.FindArticleArgs} message FindArticleArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindArticleArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.pageInfo = null;
                object.query = null;
            }
            if (message.pageInfo != null && message.hasOwnProperty("pageInfo"))
                object.pageInfo = $root.pbcommon.PageInfo.toObject(message.pageInfo, options);
            if (message.query != null && message.hasOwnProperty("query"))
                object.query = $root.pbarticle.ArticleModel.toObject(message.query, options);
            return object;
        };

        /**
         * Converts this FindArticleArgs to JSON.
         * @function toJSON
         * @memberof pbarticle.FindArticleArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindArticleArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindArticleArgs
         * @function getTypeUrl
         * @memberof pbarticle.FindArticleArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindArticleArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticle.FindArticleArgs";
        };

        return FindArticleArgs;
    })();

    pbarticle.FindArticleReply = (function() {

        /**
         * Properties of a FindArticleReply.
         * @memberof pbarticle
         * @interface IFindArticleReply
         * @property {pbcommon.EnumCode|null} [code] FindArticleReply code
         * @property {string|null} [msg] FindArticleReply msg
         * @property {pbarticle.IArticleModel|null} [data] FindArticleReply data
         * @property {Array.<pbarticle.IArticleModel>|null} [list] FindArticleReply list
         * @property {number|Long|null} [total] FindArticleReply total
         */

        /**
         * Constructs a new FindArticleReply.
         * @memberof pbarticle
         * @classdesc Represents a FindArticleReply.
         * @implements IFindArticleReply
         * @constructor
         * @param {pbarticle.IFindArticleReply=} [properties] Properties to set
         */
        function FindArticleReply(properties) {
            this.list = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindArticleReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbarticle.FindArticleReply
         * @instance
         */
        FindArticleReply.prototype.code = 0;

        /**
         * FindArticleReply msg.
         * @member {string} msg
         * @memberof pbarticle.FindArticleReply
         * @instance
         */
        FindArticleReply.prototype.msg = "";

        /**
         * FindArticleReply data.
         * @member {pbarticle.IArticleModel|null|undefined} data
         * @memberof pbarticle.FindArticleReply
         * @instance
         */
        FindArticleReply.prototype.data = null;

        /**
         * FindArticleReply list.
         * @member {Array.<pbarticle.IArticleModel>} list
         * @memberof pbarticle.FindArticleReply
         * @instance
         */
        FindArticleReply.prototype.list = $util.emptyArray;

        /**
         * FindArticleReply total.
         * @member {number|Long} total
         * @memberof pbarticle.FindArticleReply
         * @instance
         */
        FindArticleReply.prototype.total = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new FindArticleReply instance using the specified properties.
         * @function create
         * @memberof pbarticle.FindArticleReply
         * @static
         * @param {pbarticle.IFindArticleReply=} [properties] Properties to set
         * @returns {pbarticle.FindArticleReply} FindArticleReply instance
         */
        FindArticleReply.create = function create(properties) {
            return new FindArticleReply(properties);
        };

        /**
         * Encodes the specified FindArticleReply message. Does not implicitly {@link pbarticle.FindArticleReply.verify|verify} messages.
         * @function encode
         * @memberof pbarticle.FindArticleReply
         * @static
         * @param {pbarticle.IFindArticleReply} message FindArticleReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindArticleReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                $root.pbarticle.ArticleModel.encode(message.data, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.list != null && message.list.length)
                for (var i = 0; i < message.list.length; ++i)
                    $root.pbarticle.ArticleModel.encode(message.list[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.total != null && Object.hasOwnProperty.call(message, "total"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.total);
            return writer;
        };

        /**
         * Encodes the specified FindArticleReply message, length delimited. Does not implicitly {@link pbarticle.FindArticleReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticle.FindArticleReply
         * @static
         * @param {pbarticle.IFindArticleReply} message FindArticleReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindArticleReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindArticleReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticle.FindArticleReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticle.FindArticleReply} FindArticleReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindArticleReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticle.FindArticleReply();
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
                        message.data = $root.pbarticle.ArticleModel.decode(reader, reader.uint32());
                        break;
                    }
                case 4: {
                        if (!(message.list && message.list.length))
                            message.list = [];
                        message.list.push($root.pbarticle.ArticleModel.decode(reader, reader.uint32()));
                        break;
                    }
                case 5: {
                        message.total = reader.int64();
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
         * Decodes a FindArticleReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticle.FindArticleReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticle.FindArticleReply} FindArticleReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindArticleReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindArticleReply message.
         * @function verify
         * @memberof pbarticle.FindArticleReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindArticleReply.verify = function verify(message) {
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
                var error = $root.pbarticle.ArticleModel.verify(message.data);
                if (error)
                    return "data." + error;
            }
            if (message.list != null && message.hasOwnProperty("list")) {
                if (!Array.isArray(message.list))
                    return "list: array expected";
                for (var i = 0; i < message.list.length; ++i) {
                    var error = $root.pbarticle.ArticleModel.verify(message.list[i]);
                    if (error)
                        return "list." + error;
                }
            }
            if (message.total != null && message.hasOwnProperty("total"))
                if (!$util.isInteger(message.total) && !(message.total && $util.isInteger(message.total.low) && $util.isInteger(message.total.high)))
                    return "total: integer|Long expected";
            return null;
        };

        /**
         * Creates a FindArticleReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticle.FindArticleReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticle.FindArticleReply} FindArticleReply
         */
        FindArticleReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticle.FindArticleReply)
                return object;
            var message = new $root.pbarticle.FindArticleReply();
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
                    throw TypeError(".pbarticle.FindArticleReply.data: object expected");
                message.data = $root.pbarticle.ArticleModel.fromObject(object.data);
            }
            if (object.list) {
                if (!Array.isArray(object.list))
                    throw TypeError(".pbarticle.FindArticleReply.list: array expected");
                message.list = [];
                for (var i = 0; i < object.list.length; ++i) {
                    if (typeof object.list[i] !== "object")
                        throw TypeError(".pbarticle.FindArticleReply.list: object expected");
                    message.list[i] = $root.pbarticle.ArticleModel.fromObject(object.list[i]);
                }
            }
            if (object.total != null)
                if ($util.Long)
                    (message.total = $util.Long.fromValue(object.total)).unsigned = false;
                else if (typeof object.total === "string")
                    message.total = parseInt(object.total, 10);
                else if (typeof object.total === "number")
                    message.total = object.total;
                else if (typeof object.total === "object")
                    message.total = new $util.LongBits(object.total.low >>> 0, object.total.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a FindArticleReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticle.FindArticleReply
         * @static
         * @param {pbarticle.FindArticleReply} message FindArticleReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindArticleReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.list = [];
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
                object.data = null;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.total = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.total = options.longs === String ? "0" : 0;
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.data != null && message.hasOwnProperty("data"))
                object.data = $root.pbarticle.ArticleModel.toObject(message.data, options);
            if (message.list && message.list.length) {
                object.list = [];
                for (var j = 0; j < message.list.length; ++j)
                    object.list[j] = $root.pbarticle.ArticleModel.toObject(message.list[j], options);
            }
            if (message.total != null && message.hasOwnProperty("total"))
                if (typeof message.total === "number")
                    object.total = options.longs === String ? String(message.total) : message.total;
                else
                    object.total = options.longs === String ? $util.Long.prototype.toString.call(message.total) : options.longs === Number ? new $util.LongBits(message.total.low >>> 0, message.total.high >>> 0).toNumber() : message.total;
            return object;
        };

        /**
         * Converts this FindArticleReply to JSON.
         * @function toJSON
         * @memberof pbarticle.FindArticleReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindArticleReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindArticleReply
         * @function getTypeUrl
         * @memberof pbarticle.FindArticleReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindArticleReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticle.FindArticleReply";
        };

        return FindArticleReply;
    })();

    pbarticle.Article = (function() {

        /**
         * Constructs a new Article service.
         * @memberof pbarticle
         * @classdesc Represents an Article
         * @extends $protobuf.rpc.Service
         * @constructor
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         */
        function Article(rpcImpl, requestDelimited, responseDelimited) {
            $protobuf.rpc.Service.call(this, rpcImpl, requestDelimited, responseDelimited);
        }

        (Article.prototype = Object.create($protobuf.rpc.Service.prototype)).constructor = Article;

        /**
         * Creates new Article service using the specified rpc implementation.
         * @function create
         * @memberof pbarticle.Article
         * @static
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         * @returns {Article} RPC service. Useful where requests and/or responses are streamed.
         */
        Article.create = function create(rpcImpl, requestDelimited, responseDelimited) {
            return new this(rpcImpl, requestDelimited, responseDelimited);
        };

        /**
         * Callback as used by {@link pbarticle.Article#createArticle}.
         * @memberof pbarticle.Article
         * @typedef CreateArticleCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls CreateArticle.
         * @function createArticle
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IArticleModel} request ArticleModel message or plain object
         * @param {pbarticle.Article.CreateArticleCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(Article.prototype.createArticle = function createArticle(request, callback) {
            return this.rpcCall(createArticle, $root.pbarticle.ArticleModel, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "CreateArticle" });

        /**
         * Calls CreateArticle.
         * @function createArticle
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IArticleModel} request ArticleModel message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.Article#updateArticle}.
         * @memberof pbarticle.Article
         * @typedef UpdateArticleCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls UpdateArticle.
         * @function updateArticle
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IArticleModel} request ArticleModel message or plain object
         * @param {pbarticle.Article.UpdateArticleCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(Article.prototype.updateArticle = function updateArticle(request, callback) {
            return this.rpcCall(updateArticle, $root.pbarticle.ArticleModel, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "UpdateArticle" });

        /**
         * Calls UpdateArticle.
         * @function updateArticle
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IArticleModel} request ArticleModel message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.Article#deleteArticle}.
         * @memberof pbarticle.Article
         * @typedef DeleteArticleCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls DeleteArticle.
         * @function deleteArticle
         * @memberof pbarticle.Article
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbarticle.Article.DeleteArticleCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(Article.prototype.deleteArticle = function deleteArticle(request, callback) {
            return this.rpcCall(deleteArticle, $root.pbcommon.IdArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "DeleteArticle" });

        /**
         * Calls DeleteArticle.
         * @function deleteArticle
         * @memberof pbarticle.Article
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.Article#findArticleById}.
         * @memberof pbarticle.Article
         * @typedef FindArticleByIdCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticle.FindArticleReply} [response] FindArticleReply
         */

        /**
         * Calls FindArticleById.
         * @function findArticleById
         * @memberof pbarticle.Article
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbarticle.Article.FindArticleByIdCallback} callback Node-style callback called with the error, if any, and FindArticleReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(Article.prototype.findArticleById = function findArticleById(request, callback) {
            return this.rpcCall(findArticleById, $root.pbcommon.IdArgs, $root.pbarticle.FindArticleReply, request, callback);
        }, "name", { value: "FindArticleById" });

        /**
         * Calls FindArticleById.
         * @function findArticleById
         * @memberof pbarticle.Article
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbarticle.FindArticleReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.Article#findArticleList}.
         * @memberof pbarticle.Article
         * @typedef FindArticleListCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticle.FindArticleReply} [response] FindArticleReply
         */

        /**
         * Calls FindArticleList.
         * @function findArticleList
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IFindArticleArgs} request FindArticleArgs message or plain object
         * @param {pbarticle.Article.FindArticleListCallback} callback Node-style callback called with the error, if any, and FindArticleReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(Article.prototype.findArticleList = function findArticleList(request, callback) {
            return this.rpcCall(findArticleList, $root.pbarticle.FindArticleArgs, $root.pbarticle.FindArticleReply, request, callback);
        }, "name", { value: "FindArticleList" });

        /**
         * Calls FindArticleList.
         * @function findArticleList
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IFindArticleArgs} request FindArticleArgs message or plain object
         * @returns {Promise<pbarticle.FindArticleReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.Article#findArticleBySlug}.
         * @memberof pbarticle.Article
         * @typedef FindArticleBySlugCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticle.FindArticleReply} [response] FindArticleReply
         */

        /**
         * Calls FindArticleBySlug.
         * @function findArticleBySlug
         * @memberof pbarticle.Article
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbarticle.Article.FindArticleBySlugCallback} callback Node-style callback called with the error, if any, and FindArticleReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(Article.prototype.findArticleBySlug = function findArticleBySlug(request, callback) {
            return this.rpcCall(findArticleBySlug, $root.pbcommon.IdArgs, $root.pbarticle.FindArticleReply, request, callback);
        }, "name", { value: "FindArticleBySlug" });

        /**
         * Calls FindArticleBySlug.
         * @function findArticleBySlug
         * @memberof pbarticle.Article
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbarticle.FindArticleReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.Article#findPublicArticles}.
         * @memberof pbarticle.Article
         * @typedef FindPublicArticlesCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticle.FindArticleReply} [response] FindArticleReply
         */

        /**
         * Calls FindPublicArticles.
         * @function findPublicArticles
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IFindArticleArgs} request FindArticleArgs message or plain object
         * @param {pbarticle.Article.FindPublicArticlesCallback} callback Node-style callback called with the error, if any, and FindArticleReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(Article.prototype.findPublicArticles = function findPublicArticles(request, callback) {
            return this.rpcCall(findPublicArticles, $root.pbarticle.FindArticleArgs, $root.pbarticle.FindArticleReply, request, callback);
        }, "name", { value: "FindPublicArticles" });

        /**
         * Calls FindPublicArticles.
         * @function findPublicArticles
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IFindArticleArgs} request FindArticleArgs message or plain object
         * @returns {Promise<pbarticle.FindArticleReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.Article#findArticlesByCategory}.
         * @memberof pbarticle.Article
         * @typedef FindArticlesByCategoryCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticle.FindArticleReply} [response] FindArticleReply
         */

        /**
         * Calls FindArticlesByCategory.
         * @function findArticlesByCategory
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IFindArticleArgs} request FindArticleArgs message or plain object
         * @param {pbarticle.Article.FindArticlesByCategoryCallback} callback Node-style callback called with the error, if any, and FindArticleReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(Article.prototype.findArticlesByCategory = function findArticlesByCategory(request, callback) {
            return this.rpcCall(findArticlesByCategory, $root.pbarticle.FindArticleArgs, $root.pbarticle.FindArticleReply, request, callback);
        }, "name", { value: "FindArticlesByCategory" });

        /**
         * Calls FindArticlesByCategory.
         * @function findArticlesByCategory
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IFindArticleArgs} request FindArticleArgs message or plain object
         * @returns {Promise<pbarticle.FindArticleReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.Article#findArticlesByUserId}.
         * @memberof pbarticle.Article
         * @typedef FindArticlesByUserIdCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticle.FindArticleReply} [response] FindArticleReply
         */

        /**
         * Calls FindArticlesByUserId.
         * @function findArticlesByUserId
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IFindArticleArgs} request FindArticleArgs message or plain object
         * @param {pbarticle.Article.FindArticlesByUserIdCallback} callback Node-style callback called with the error, if any, and FindArticleReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(Article.prototype.findArticlesByUserId = function findArticlesByUserId(request, callback) {
            return this.rpcCall(findArticlesByUserId, $root.pbarticle.FindArticleArgs, $root.pbarticle.FindArticleReply, request, callback);
        }, "name", { value: "FindArticlesByUserId" });

        /**
         * Calls FindArticlesByUserId.
         * @function findArticlesByUserId
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IFindArticleArgs} request FindArticleArgs message or plain object
         * @returns {Promise<pbarticle.FindArticleReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.Article#findFeaturedArticles}.
         * @memberof pbarticle.Article
         * @typedef FindFeaturedArticlesCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticle.FindArticleReply} [response] FindArticleReply
         */

        /**
         * Calls FindFeaturedArticles.
         * @function findFeaturedArticles
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IFindArticleArgs} request FindArticleArgs message or plain object
         * @param {pbarticle.Article.FindFeaturedArticlesCallback} callback Node-style callback called with the error, if any, and FindArticleReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(Article.prototype.findFeaturedArticles = function findFeaturedArticles(request, callback) {
            return this.rpcCall(findFeaturedArticles, $root.pbarticle.FindArticleArgs, $root.pbarticle.FindArticleReply, request, callback);
        }, "name", { value: "FindFeaturedArticles" });

        /**
         * Calls FindFeaturedArticles.
         * @function findFeaturedArticles
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IFindArticleArgs} request FindArticleArgs message or plain object
         * @returns {Promise<pbarticle.FindArticleReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.Article#incrementViewCount}.
         * @memberof pbarticle.Article
         * @typedef IncrementViewCountCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls IncrementViewCount.
         * @function incrementViewCount
         * @memberof pbarticle.Article
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbarticle.Article.IncrementViewCountCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(Article.prototype.incrementViewCount = function incrementViewCount(request, callback) {
            return this.rpcCall(incrementViewCount, $root.pbcommon.IdArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "IncrementViewCount" });

        /**
         * Calls IncrementViewCount.
         * @function incrementViewCount
         * @memberof pbarticle.Article
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.Article#publishArticle}.
         * @memberof pbarticle.Article
         * @typedef PublishArticleCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls PublishArticle.
         * @function publishArticle
         * @memberof pbarticle.Article
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbarticle.Article.PublishArticleCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(Article.prototype.publishArticle = function publishArticle(request, callback) {
            return this.rpcCall(publishArticle, $root.pbcommon.IdArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "PublishArticle" });

        /**
         * Calls PublishArticle.
         * @function publishArticle
         * @memberof pbarticle.Article
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.Article#listArticlesForSearch}.
         * @memberof pbarticle.Article
         * @typedef ListArticlesForSearchCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticle.ListArticlesForSearchReply} [response] ListArticlesForSearchReply
         */

        /**
         * Calls ListArticlesForSearch.
         * @function listArticlesForSearch
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IListArticlesForSearchArgs} request ListArticlesForSearchArgs message or plain object
         * @param {pbarticle.Article.ListArticlesForSearchCallback} callback Node-style callback called with the error, if any, and ListArticlesForSearchReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(Article.prototype.listArticlesForSearch = function listArticlesForSearch(request, callback) {
            return this.rpcCall(listArticlesForSearch, $root.pbarticle.ListArticlesForSearchArgs, $root.pbarticle.ListArticlesForSearchReply, request, callback);
        }, "name", { value: "ListArticlesForSearch" });

        /**
         * Calls ListArticlesForSearch.
         * @function listArticlesForSearch
         * @memberof pbarticle.Article
         * @instance
         * @param {pbarticle.IListArticlesForSearchArgs} request ListArticlesForSearchArgs message or plain object
         * @returns {Promise<pbarticle.ListArticlesForSearchReply>} Promise
         * @variation 2
         */

        return Article;
    })();

    pbarticle.ArticleSearchHit = (function() {

        /**
         * Properties of an ArticleSearchHit.
         * @memberof pbarticle
         * @interface IArticleSearchHit
         * @property {number|Long|null} [id] ArticleSearchHit id
         * @property {string|null} [title] ArticleSearchHit title
         * @property {string|null} [keywords] ArticleSearchHit keywords
         * @property {string|null} [description] ArticleSearchHit description
         * @property {number|Long|null} [categoryId] ArticleSearchHit categoryId
         * @property {number|null} [score] ArticleSearchHit score
         */

        /**
         * Constructs a new ArticleSearchHit.
         * @memberof pbarticle
         * @classdesc Represents an ArticleSearchHit.
         * @implements IArticleSearchHit
         * @constructor
         * @param {pbarticle.IArticleSearchHit=} [properties] Properties to set
         */
        function ArticleSearchHit(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ArticleSearchHit id.
         * @member {number|Long} id
         * @memberof pbarticle.ArticleSearchHit
         * @instance
         */
        ArticleSearchHit.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleSearchHit title.
         * @member {string} title
         * @memberof pbarticle.ArticleSearchHit
         * @instance
         */
        ArticleSearchHit.prototype.title = "";

        /**
         * ArticleSearchHit keywords.
         * @member {string} keywords
         * @memberof pbarticle.ArticleSearchHit
         * @instance
         */
        ArticleSearchHit.prototype.keywords = "";

        /**
         * ArticleSearchHit description.
         * @member {string} description
         * @memberof pbarticle.ArticleSearchHit
         * @instance
         */
        ArticleSearchHit.prototype.description = "";

        /**
         * ArticleSearchHit categoryId.
         * @member {number|Long} categoryId
         * @memberof pbarticle.ArticleSearchHit
         * @instance
         */
        ArticleSearchHit.prototype.categoryId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleSearchHit score.
         * @member {number} score
         * @memberof pbarticle.ArticleSearchHit
         * @instance
         */
        ArticleSearchHit.prototype.score = 0;

        /**
         * Creates a new ArticleSearchHit instance using the specified properties.
         * @function create
         * @memberof pbarticle.ArticleSearchHit
         * @static
         * @param {pbarticle.IArticleSearchHit=} [properties] Properties to set
         * @returns {pbarticle.ArticleSearchHit} ArticleSearchHit instance
         */
        ArticleSearchHit.create = function create(properties) {
            return new ArticleSearchHit(properties);
        };

        /**
         * Encodes the specified ArticleSearchHit message. Does not implicitly {@link pbarticle.ArticleSearchHit.verify|verify} messages.
         * @function encode
         * @memberof pbarticle.ArticleSearchHit
         * @static
         * @param {pbarticle.IArticleSearchHit} message ArticleSearchHit message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ArticleSearchHit.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.title != null && Object.hasOwnProperty.call(message, "title"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.title);
            if (message.keywords != null && Object.hasOwnProperty.call(message, "keywords"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.keywords);
            if (message.description != null && Object.hasOwnProperty.call(message, "description"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.description);
            if (message.categoryId != null && Object.hasOwnProperty.call(message, "categoryId"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.categoryId);
            if (message.score != null && Object.hasOwnProperty.call(message, "score"))
                writer.uint32(/* id 6, wireType 5 =*/53).float(message.score);
            return writer;
        };

        /**
         * Encodes the specified ArticleSearchHit message, length delimited. Does not implicitly {@link pbarticle.ArticleSearchHit.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticle.ArticleSearchHit
         * @static
         * @param {pbarticle.IArticleSearchHit} message ArticleSearchHit message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ArticleSearchHit.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an ArticleSearchHit message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticle.ArticleSearchHit
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticle.ArticleSearchHit} ArticleSearchHit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ArticleSearchHit.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticle.ArticleSearchHit();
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
                        message.title = reader.string();
                        break;
                    }
                case 3: {
                        message.keywords = reader.string();
                        break;
                    }
                case 4: {
                        message.description = reader.string();
                        break;
                    }
                case 5: {
                        message.categoryId = reader.int64();
                        break;
                    }
                case 6: {
                        message.score = reader.float();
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
         * Decodes an ArticleSearchHit message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticle.ArticleSearchHit
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticle.ArticleSearchHit} ArticleSearchHit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ArticleSearchHit.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an ArticleSearchHit message.
         * @function verify
         * @memberof pbarticle.ArticleSearchHit
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ArticleSearchHit.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.title != null && message.hasOwnProperty("title"))
                if (!$util.isString(message.title))
                    return "title: string expected";
            if (message.keywords != null && message.hasOwnProperty("keywords"))
                if (!$util.isString(message.keywords))
                    return "keywords: string expected";
            if (message.description != null && message.hasOwnProperty("description"))
                if (!$util.isString(message.description))
                    return "description: string expected";
            if (message.categoryId != null && message.hasOwnProperty("categoryId"))
                if (!$util.isInteger(message.categoryId) && !(message.categoryId && $util.isInteger(message.categoryId.low) && $util.isInteger(message.categoryId.high)))
                    return "categoryId: integer|Long expected";
            if (message.score != null && message.hasOwnProperty("score"))
                if (typeof message.score !== "number")
                    return "score: number expected";
            return null;
        };

        /**
         * Creates an ArticleSearchHit message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticle.ArticleSearchHit
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticle.ArticleSearchHit} ArticleSearchHit
         */
        ArticleSearchHit.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticle.ArticleSearchHit)
                return object;
            var message = new $root.pbarticle.ArticleSearchHit();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.title != null)
                message.title = String(object.title);
            if (object.keywords != null)
                message.keywords = String(object.keywords);
            if (object.description != null)
                message.description = String(object.description);
            if (object.categoryId != null)
                if ($util.Long)
                    (message.categoryId = $util.Long.fromValue(object.categoryId)).unsigned = false;
                else if (typeof object.categoryId === "string")
                    message.categoryId = parseInt(object.categoryId, 10);
                else if (typeof object.categoryId === "number")
                    message.categoryId = object.categoryId;
                else if (typeof object.categoryId === "object")
                    message.categoryId = new $util.LongBits(object.categoryId.low >>> 0, object.categoryId.high >>> 0).toNumber();
            if (object.score != null)
                message.score = Number(object.score);
            return message;
        };

        /**
         * Creates a plain object from an ArticleSearchHit message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticle.ArticleSearchHit
         * @static
         * @param {pbarticle.ArticleSearchHit} message ArticleSearchHit
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ArticleSearchHit.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.title = "";
                object.keywords = "";
                object.description = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.categoryId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.categoryId = options.longs === String ? "0" : 0;
                object.score = 0;
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.title != null && message.hasOwnProperty("title"))
                object.title = message.title;
            if (message.keywords != null && message.hasOwnProperty("keywords"))
                object.keywords = message.keywords;
            if (message.description != null && message.hasOwnProperty("description"))
                object.description = message.description;
            if (message.categoryId != null && message.hasOwnProperty("categoryId"))
                if (typeof message.categoryId === "number")
                    object.categoryId = options.longs === String ? String(message.categoryId) : message.categoryId;
                else
                    object.categoryId = options.longs === String ? $util.Long.prototype.toString.call(message.categoryId) : options.longs === Number ? new $util.LongBits(message.categoryId.low >>> 0, message.categoryId.high >>> 0).toNumber() : message.categoryId;
            if (message.score != null && message.hasOwnProperty("score"))
                object.score = options.json && !isFinite(message.score) ? String(message.score) : message.score;
            return object;
        };

        /**
         * Converts this ArticleSearchHit to JSON.
         * @function toJSON
         * @memberof pbarticle.ArticleSearchHit
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ArticleSearchHit.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ArticleSearchHit
         * @function getTypeUrl
         * @memberof pbarticle.ArticleSearchHit
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ArticleSearchHit.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticle.ArticleSearchHit";
        };

        return ArticleSearchHit;
    })();

    pbarticle.ListArticlesForSearchArgs = (function() {

        /**
         * Properties of a ListArticlesForSearchArgs.
         * @memberof pbarticle
         * @interface IListArticlesForSearchArgs
         * @property {string|null} [keyword] ListArticlesForSearchArgs keyword
         * @property {string|null} [companyId] ListArticlesForSearchArgs companyId
         * @property {number|null} [limit] ListArticlesForSearchArgs limit
         */

        /**
         * Constructs a new ListArticlesForSearchArgs.
         * @memberof pbarticle
         * @classdesc Represents a ListArticlesForSearchArgs.
         * @implements IListArticlesForSearchArgs
         * @constructor
         * @param {pbarticle.IListArticlesForSearchArgs=} [properties] Properties to set
         */
        function ListArticlesForSearchArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ListArticlesForSearchArgs keyword.
         * @member {string} keyword
         * @memberof pbarticle.ListArticlesForSearchArgs
         * @instance
         */
        ListArticlesForSearchArgs.prototype.keyword = "";

        /**
         * ListArticlesForSearchArgs companyId.
         * @member {string} companyId
         * @memberof pbarticle.ListArticlesForSearchArgs
         * @instance
         */
        ListArticlesForSearchArgs.prototype.companyId = "";

        /**
         * ListArticlesForSearchArgs limit.
         * @member {number} limit
         * @memberof pbarticle.ListArticlesForSearchArgs
         * @instance
         */
        ListArticlesForSearchArgs.prototype.limit = 0;

        /**
         * Creates a new ListArticlesForSearchArgs instance using the specified properties.
         * @function create
         * @memberof pbarticle.ListArticlesForSearchArgs
         * @static
         * @param {pbarticle.IListArticlesForSearchArgs=} [properties] Properties to set
         * @returns {pbarticle.ListArticlesForSearchArgs} ListArticlesForSearchArgs instance
         */
        ListArticlesForSearchArgs.create = function create(properties) {
            return new ListArticlesForSearchArgs(properties);
        };

        /**
         * Encodes the specified ListArticlesForSearchArgs message. Does not implicitly {@link pbarticle.ListArticlesForSearchArgs.verify|verify} messages.
         * @function encode
         * @memberof pbarticle.ListArticlesForSearchArgs
         * @static
         * @param {pbarticle.IListArticlesForSearchArgs} message ListArticlesForSearchArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ListArticlesForSearchArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.keyword != null && Object.hasOwnProperty.call(message, "keyword"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.keyword);
            if (message.companyId != null && Object.hasOwnProperty.call(message, "companyId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.companyId);
            if (message.limit != null && Object.hasOwnProperty.call(message, "limit"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.limit);
            return writer;
        };

        /**
         * Encodes the specified ListArticlesForSearchArgs message, length delimited. Does not implicitly {@link pbarticle.ListArticlesForSearchArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticle.ListArticlesForSearchArgs
         * @static
         * @param {pbarticle.IListArticlesForSearchArgs} message ListArticlesForSearchArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ListArticlesForSearchArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ListArticlesForSearchArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticle.ListArticlesForSearchArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticle.ListArticlesForSearchArgs} ListArticlesForSearchArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ListArticlesForSearchArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticle.ListArticlesForSearchArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.keyword = reader.string();
                        break;
                    }
                case 2: {
                        message.companyId = reader.string();
                        break;
                    }
                case 3: {
                        message.limit = reader.int32();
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
         * Decodes a ListArticlesForSearchArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticle.ListArticlesForSearchArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticle.ListArticlesForSearchArgs} ListArticlesForSearchArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ListArticlesForSearchArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ListArticlesForSearchArgs message.
         * @function verify
         * @memberof pbarticle.ListArticlesForSearchArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ListArticlesForSearchArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.keyword != null && message.hasOwnProperty("keyword"))
                if (!$util.isString(message.keyword))
                    return "keyword: string expected";
            if (message.companyId != null && message.hasOwnProperty("companyId"))
                if (!$util.isString(message.companyId))
                    return "companyId: string expected";
            if (message.limit != null && message.hasOwnProperty("limit"))
                if (!$util.isInteger(message.limit))
                    return "limit: integer expected";
            return null;
        };

        /**
         * Creates a ListArticlesForSearchArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticle.ListArticlesForSearchArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticle.ListArticlesForSearchArgs} ListArticlesForSearchArgs
         */
        ListArticlesForSearchArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticle.ListArticlesForSearchArgs)
                return object;
            var message = new $root.pbarticle.ListArticlesForSearchArgs();
            if (object.keyword != null)
                message.keyword = String(object.keyword);
            if (object.companyId != null)
                message.companyId = String(object.companyId);
            if (object.limit != null)
                message.limit = object.limit | 0;
            return message;
        };

        /**
         * Creates a plain object from a ListArticlesForSearchArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticle.ListArticlesForSearchArgs
         * @static
         * @param {pbarticle.ListArticlesForSearchArgs} message ListArticlesForSearchArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ListArticlesForSearchArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.keyword = "";
                object.companyId = "";
                object.limit = 0;
            }
            if (message.keyword != null && message.hasOwnProperty("keyword"))
                object.keyword = message.keyword;
            if (message.companyId != null && message.hasOwnProperty("companyId"))
                object.companyId = message.companyId;
            if (message.limit != null && message.hasOwnProperty("limit"))
                object.limit = message.limit;
            return object;
        };

        /**
         * Converts this ListArticlesForSearchArgs to JSON.
         * @function toJSON
         * @memberof pbarticle.ListArticlesForSearchArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ListArticlesForSearchArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ListArticlesForSearchArgs
         * @function getTypeUrl
         * @memberof pbarticle.ListArticlesForSearchArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ListArticlesForSearchArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticle.ListArticlesForSearchArgs";
        };

        return ListArticlesForSearchArgs;
    })();

    pbarticle.ListArticlesForSearchReply = (function() {

        /**
         * Properties of a ListArticlesForSearchReply.
         * @memberof pbarticle
         * @interface IListArticlesForSearchReply
         * @property {pbcommon.EnumCode|null} [code] ListArticlesForSearchReply code
         * @property {string|null} [msg] ListArticlesForSearchReply msg
         * @property {Array.<pbarticle.IArticleSearchHit>|null} [items] ListArticlesForSearchReply items
         */

        /**
         * Constructs a new ListArticlesForSearchReply.
         * @memberof pbarticle
         * @classdesc Represents a ListArticlesForSearchReply.
         * @implements IListArticlesForSearchReply
         * @constructor
         * @param {pbarticle.IListArticlesForSearchReply=} [properties] Properties to set
         */
        function ListArticlesForSearchReply(properties) {
            this.items = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ListArticlesForSearchReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbarticle.ListArticlesForSearchReply
         * @instance
         */
        ListArticlesForSearchReply.prototype.code = 0;

        /**
         * ListArticlesForSearchReply msg.
         * @member {string} msg
         * @memberof pbarticle.ListArticlesForSearchReply
         * @instance
         */
        ListArticlesForSearchReply.prototype.msg = "";

        /**
         * ListArticlesForSearchReply items.
         * @member {Array.<pbarticle.IArticleSearchHit>} items
         * @memberof pbarticle.ListArticlesForSearchReply
         * @instance
         */
        ListArticlesForSearchReply.prototype.items = $util.emptyArray;

        /**
         * Creates a new ListArticlesForSearchReply instance using the specified properties.
         * @function create
         * @memberof pbarticle.ListArticlesForSearchReply
         * @static
         * @param {pbarticle.IListArticlesForSearchReply=} [properties] Properties to set
         * @returns {pbarticle.ListArticlesForSearchReply} ListArticlesForSearchReply instance
         */
        ListArticlesForSearchReply.create = function create(properties) {
            return new ListArticlesForSearchReply(properties);
        };

        /**
         * Encodes the specified ListArticlesForSearchReply message. Does not implicitly {@link pbarticle.ListArticlesForSearchReply.verify|verify} messages.
         * @function encode
         * @memberof pbarticle.ListArticlesForSearchReply
         * @static
         * @param {pbarticle.IListArticlesForSearchReply} message ListArticlesForSearchReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ListArticlesForSearchReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.items != null && message.items.length)
                for (var i = 0; i < message.items.length; ++i)
                    $root.pbarticle.ArticleSearchHit.encode(message.items[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ListArticlesForSearchReply message, length delimited. Does not implicitly {@link pbarticle.ListArticlesForSearchReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticle.ListArticlesForSearchReply
         * @static
         * @param {pbarticle.IListArticlesForSearchReply} message ListArticlesForSearchReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ListArticlesForSearchReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ListArticlesForSearchReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticle.ListArticlesForSearchReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticle.ListArticlesForSearchReply} ListArticlesForSearchReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ListArticlesForSearchReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticle.ListArticlesForSearchReply();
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
                        if (!(message.items && message.items.length))
                            message.items = [];
                        message.items.push($root.pbarticle.ArticleSearchHit.decode(reader, reader.uint32()));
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
         * Decodes a ListArticlesForSearchReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticle.ListArticlesForSearchReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticle.ListArticlesForSearchReply} ListArticlesForSearchReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ListArticlesForSearchReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ListArticlesForSearchReply message.
         * @function verify
         * @memberof pbarticle.ListArticlesForSearchReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ListArticlesForSearchReply.verify = function verify(message) {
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
            if (message.items != null && message.hasOwnProperty("items")) {
                if (!Array.isArray(message.items))
                    return "items: array expected";
                for (var i = 0; i < message.items.length; ++i) {
                    var error = $root.pbarticle.ArticleSearchHit.verify(message.items[i]);
                    if (error)
                        return "items." + error;
                }
            }
            return null;
        };

        /**
         * Creates a ListArticlesForSearchReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticle.ListArticlesForSearchReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticle.ListArticlesForSearchReply} ListArticlesForSearchReply
         */
        ListArticlesForSearchReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticle.ListArticlesForSearchReply)
                return object;
            var message = new $root.pbarticle.ListArticlesForSearchReply();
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
            if (object.items) {
                if (!Array.isArray(object.items))
                    throw TypeError(".pbarticle.ListArticlesForSearchReply.items: array expected");
                message.items = [];
                for (var i = 0; i < object.items.length; ++i) {
                    if (typeof object.items[i] !== "object")
                        throw TypeError(".pbarticle.ListArticlesForSearchReply.items: object expected");
                    message.items[i] = $root.pbarticle.ArticleSearchHit.fromObject(object.items[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a ListArticlesForSearchReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticle.ListArticlesForSearchReply
         * @static
         * @param {pbarticle.ListArticlesForSearchReply} message ListArticlesForSearchReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ListArticlesForSearchReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.items = [];
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.items && message.items.length) {
                object.items = [];
                for (var j = 0; j < message.items.length; ++j)
                    object.items[j] = $root.pbarticle.ArticleSearchHit.toObject(message.items[j], options);
            }
            return object;
        };

        /**
         * Converts this ListArticlesForSearchReply to JSON.
         * @function toJSON
         * @memberof pbarticle.ListArticlesForSearchReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ListArticlesForSearchReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ListArticlesForSearchReply
         * @function getTypeUrl
         * @memberof pbarticle.ListArticlesForSearchReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ListArticlesForSearchReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticle.ListArticlesForSearchReply";
        };

        return ListArticlesForSearchReply;
    })();

    pbarticle.ArticleProduct = (function() {

        /**
         * Properties of an ArticleProduct.
         * @memberof pbarticle
         * @interface IArticleProduct
         * @property {number|Long|null} [id] ArticleProduct id
         * @property {number|Long|null} [articleId] ArticleProduct articleId
         * @property {number|Long|null} [productId] ArticleProduct productId
         * @property {number|null} [sort] ArticleProduct sort
         * @property {number|Long|null} [createdAt] ArticleProduct createdAt
         * @property {string|null} [articleTitle] ArticleProduct articleTitle
         * @property {string|null} [articleCover] ArticleProduct articleCover
         * @property {string|null} [productName] ArticleProduct productName
         */

        /**
         * Constructs a new ArticleProduct.
         * @memberof pbarticle
         * @classdesc Represents an ArticleProduct.
         * @implements IArticleProduct
         * @constructor
         * @param {pbarticle.IArticleProduct=} [properties] Properties to set
         */
        function ArticleProduct(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ArticleProduct id.
         * @member {number|Long} id
         * @memberof pbarticle.ArticleProduct
         * @instance
         */
        ArticleProduct.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleProduct articleId.
         * @member {number|Long} articleId
         * @memberof pbarticle.ArticleProduct
         * @instance
         */
        ArticleProduct.prototype.articleId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleProduct productId.
         * @member {number|Long} productId
         * @memberof pbarticle.ArticleProduct
         * @instance
         */
        ArticleProduct.prototype.productId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleProduct sort.
         * @member {number} sort
         * @memberof pbarticle.ArticleProduct
         * @instance
         */
        ArticleProduct.prototype.sort = 0;

        /**
         * ArticleProduct createdAt.
         * @member {number|Long} createdAt
         * @memberof pbarticle.ArticleProduct
         * @instance
         */
        ArticleProduct.prototype.createdAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleProduct articleTitle.
         * @member {string} articleTitle
         * @memberof pbarticle.ArticleProduct
         * @instance
         */
        ArticleProduct.prototype.articleTitle = "";

        /**
         * ArticleProduct articleCover.
         * @member {string} articleCover
         * @memberof pbarticle.ArticleProduct
         * @instance
         */
        ArticleProduct.prototype.articleCover = "";

        /**
         * ArticleProduct productName.
         * @member {string} productName
         * @memberof pbarticle.ArticleProduct
         * @instance
         */
        ArticleProduct.prototype.productName = "";

        /**
         * Creates a new ArticleProduct instance using the specified properties.
         * @function create
         * @memberof pbarticle.ArticleProduct
         * @static
         * @param {pbarticle.IArticleProduct=} [properties] Properties to set
         * @returns {pbarticle.ArticleProduct} ArticleProduct instance
         */
        ArticleProduct.create = function create(properties) {
            return new ArticleProduct(properties);
        };

        /**
         * Encodes the specified ArticleProduct message. Does not implicitly {@link pbarticle.ArticleProduct.verify|verify} messages.
         * @function encode
         * @memberof pbarticle.ArticleProduct
         * @static
         * @param {pbarticle.IArticleProduct} message ArticleProduct message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ArticleProduct.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.articleId != null && Object.hasOwnProperty.call(message, "articleId"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.articleId);
            if (message.productId != null && Object.hasOwnProperty.call(message, "productId"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.productId);
            if (message.sort != null && Object.hasOwnProperty.call(message, "sort"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.sort);
            if (message.createdAt != null && Object.hasOwnProperty.call(message, "createdAt"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.createdAt);
            if (message.articleTitle != null && Object.hasOwnProperty.call(message, "articleTitle"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.articleTitle);
            if (message.articleCover != null && Object.hasOwnProperty.call(message, "articleCover"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.articleCover);
            if (message.productName != null && Object.hasOwnProperty.call(message, "productName"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.productName);
            return writer;
        };

        /**
         * Encodes the specified ArticleProduct message, length delimited. Does not implicitly {@link pbarticle.ArticleProduct.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticle.ArticleProduct
         * @static
         * @param {pbarticle.IArticleProduct} message ArticleProduct message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ArticleProduct.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an ArticleProduct message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticle.ArticleProduct
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticle.ArticleProduct} ArticleProduct
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ArticleProduct.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticle.ArticleProduct();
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
                        message.articleId = reader.int64();
                        break;
                    }
                case 3: {
                        message.productId = reader.int64();
                        break;
                    }
                case 4: {
                        message.sort = reader.int32();
                        break;
                    }
                case 5: {
                        message.createdAt = reader.int64();
                        break;
                    }
                case 6: {
                        message.articleTitle = reader.string();
                        break;
                    }
                case 7: {
                        message.articleCover = reader.string();
                        break;
                    }
                case 8: {
                        message.productName = reader.string();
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
         * Decodes an ArticleProduct message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticle.ArticleProduct
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticle.ArticleProduct} ArticleProduct
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ArticleProduct.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an ArticleProduct message.
         * @function verify
         * @memberof pbarticle.ArticleProduct
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ArticleProduct.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.articleId != null && message.hasOwnProperty("articleId"))
                if (!$util.isInteger(message.articleId) && !(message.articleId && $util.isInteger(message.articleId.low) && $util.isInteger(message.articleId.high)))
                    return "articleId: integer|Long expected";
            if (message.productId != null && message.hasOwnProperty("productId"))
                if (!$util.isInteger(message.productId) && !(message.productId && $util.isInteger(message.productId.low) && $util.isInteger(message.productId.high)))
                    return "productId: integer|Long expected";
            if (message.sort != null && message.hasOwnProperty("sort"))
                if (!$util.isInteger(message.sort))
                    return "sort: integer expected";
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                if (!$util.isInteger(message.createdAt) && !(message.createdAt && $util.isInteger(message.createdAt.low) && $util.isInteger(message.createdAt.high)))
                    return "createdAt: integer|Long expected";
            if (message.articleTitle != null && message.hasOwnProperty("articleTitle"))
                if (!$util.isString(message.articleTitle))
                    return "articleTitle: string expected";
            if (message.articleCover != null && message.hasOwnProperty("articleCover"))
                if (!$util.isString(message.articleCover))
                    return "articleCover: string expected";
            if (message.productName != null && message.hasOwnProperty("productName"))
                if (!$util.isString(message.productName))
                    return "productName: string expected";
            return null;
        };

        /**
         * Creates an ArticleProduct message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticle.ArticleProduct
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticle.ArticleProduct} ArticleProduct
         */
        ArticleProduct.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticle.ArticleProduct)
                return object;
            var message = new $root.pbarticle.ArticleProduct();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.articleId != null)
                if ($util.Long)
                    (message.articleId = $util.Long.fromValue(object.articleId)).unsigned = false;
                else if (typeof object.articleId === "string")
                    message.articleId = parseInt(object.articleId, 10);
                else if (typeof object.articleId === "number")
                    message.articleId = object.articleId;
                else if (typeof object.articleId === "object")
                    message.articleId = new $util.LongBits(object.articleId.low >>> 0, object.articleId.high >>> 0).toNumber();
            if (object.productId != null)
                if ($util.Long)
                    (message.productId = $util.Long.fromValue(object.productId)).unsigned = false;
                else if (typeof object.productId === "string")
                    message.productId = parseInt(object.productId, 10);
                else if (typeof object.productId === "number")
                    message.productId = object.productId;
                else if (typeof object.productId === "object")
                    message.productId = new $util.LongBits(object.productId.low >>> 0, object.productId.high >>> 0).toNumber();
            if (object.sort != null)
                message.sort = object.sort | 0;
            if (object.createdAt != null)
                if ($util.Long)
                    (message.createdAt = $util.Long.fromValue(object.createdAt)).unsigned = false;
                else if (typeof object.createdAt === "string")
                    message.createdAt = parseInt(object.createdAt, 10);
                else if (typeof object.createdAt === "number")
                    message.createdAt = object.createdAt;
                else if (typeof object.createdAt === "object")
                    message.createdAt = new $util.LongBits(object.createdAt.low >>> 0, object.createdAt.high >>> 0).toNumber();
            if (object.articleTitle != null)
                message.articleTitle = String(object.articleTitle);
            if (object.articleCover != null)
                message.articleCover = String(object.articleCover);
            if (object.productName != null)
                message.productName = String(object.productName);
            return message;
        };

        /**
         * Creates a plain object from an ArticleProduct message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticle.ArticleProduct
         * @static
         * @param {pbarticle.ArticleProduct} message ArticleProduct
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ArticleProduct.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.articleId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.articleId = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.productId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.productId = options.longs === String ? "0" : 0;
                object.sort = 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.createdAt = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.createdAt = options.longs === String ? "0" : 0;
                object.articleTitle = "";
                object.articleCover = "";
                object.productName = "";
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.articleId != null && message.hasOwnProperty("articleId"))
                if (typeof message.articleId === "number")
                    object.articleId = options.longs === String ? String(message.articleId) : message.articleId;
                else
                    object.articleId = options.longs === String ? $util.Long.prototype.toString.call(message.articleId) : options.longs === Number ? new $util.LongBits(message.articleId.low >>> 0, message.articleId.high >>> 0).toNumber() : message.articleId;
            if (message.productId != null && message.hasOwnProperty("productId"))
                if (typeof message.productId === "number")
                    object.productId = options.longs === String ? String(message.productId) : message.productId;
                else
                    object.productId = options.longs === String ? $util.Long.prototype.toString.call(message.productId) : options.longs === Number ? new $util.LongBits(message.productId.low >>> 0, message.productId.high >>> 0).toNumber() : message.productId;
            if (message.sort != null && message.hasOwnProperty("sort"))
                object.sort = message.sort;
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                if (typeof message.createdAt === "number")
                    object.createdAt = options.longs === String ? String(message.createdAt) : message.createdAt;
                else
                    object.createdAt = options.longs === String ? $util.Long.prototype.toString.call(message.createdAt) : options.longs === Number ? new $util.LongBits(message.createdAt.low >>> 0, message.createdAt.high >>> 0).toNumber() : message.createdAt;
            if (message.articleTitle != null && message.hasOwnProperty("articleTitle"))
                object.articleTitle = message.articleTitle;
            if (message.articleCover != null && message.hasOwnProperty("articleCover"))
                object.articleCover = message.articleCover;
            if (message.productName != null && message.hasOwnProperty("productName"))
                object.productName = message.productName;
            return object;
        };

        /**
         * Converts this ArticleProduct to JSON.
         * @function toJSON
         * @memberof pbarticle.ArticleProduct
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ArticleProduct.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ArticleProduct
         * @function getTypeUrl
         * @memberof pbarticle.ArticleProduct
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ArticleProduct.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticle.ArticleProduct";
        };

        return ArticleProduct;
    })();

    pbarticle.BindArticleProductsArgs = (function() {

        /**
         * Properties of a BindArticleProductsArgs.
         * @memberof pbarticle
         * @interface IBindArticleProductsArgs
         * @property {number|Long|null} [articleId] BindArticleProductsArgs articleId
         * @property {Array.<number|Long>|null} [productIds] BindArticleProductsArgs productIds
         */

        /**
         * Constructs a new BindArticleProductsArgs.
         * @memberof pbarticle
         * @classdesc Represents a BindArticleProductsArgs.
         * @implements IBindArticleProductsArgs
         * @constructor
         * @param {pbarticle.IBindArticleProductsArgs=} [properties] Properties to set
         */
        function BindArticleProductsArgs(properties) {
            this.productIds = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * BindArticleProductsArgs articleId.
         * @member {number|Long} articleId
         * @memberof pbarticle.BindArticleProductsArgs
         * @instance
         */
        BindArticleProductsArgs.prototype.articleId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * BindArticleProductsArgs productIds.
         * @member {Array.<number|Long>} productIds
         * @memberof pbarticle.BindArticleProductsArgs
         * @instance
         */
        BindArticleProductsArgs.prototype.productIds = $util.emptyArray;

        /**
         * Creates a new BindArticleProductsArgs instance using the specified properties.
         * @function create
         * @memberof pbarticle.BindArticleProductsArgs
         * @static
         * @param {pbarticle.IBindArticleProductsArgs=} [properties] Properties to set
         * @returns {pbarticle.BindArticleProductsArgs} BindArticleProductsArgs instance
         */
        BindArticleProductsArgs.create = function create(properties) {
            return new BindArticleProductsArgs(properties);
        };

        /**
         * Encodes the specified BindArticleProductsArgs message. Does not implicitly {@link pbarticle.BindArticleProductsArgs.verify|verify} messages.
         * @function encode
         * @memberof pbarticle.BindArticleProductsArgs
         * @static
         * @param {pbarticle.IBindArticleProductsArgs} message BindArticleProductsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BindArticleProductsArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.articleId != null && Object.hasOwnProperty.call(message, "articleId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.articleId);
            if (message.productIds != null && message.productIds.length) {
                writer.uint32(/* id 2, wireType 2 =*/18).fork();
                for (var i = 0; i < message.productIds.length; ++i)
                    writer.int64(message.productIds[i]);
                writer.ldelim();
            }
            return writer;
        };

        /**
         * Encodes the specified BindArticleProductsArgs message, length delimited. Does not implicitly {@link pbarticle.BindArticleProductsArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticle.BindArticleProductsArgs
         * @static
         * @param {pbarticle.IBindArticleProductsArgs} message BindArticleProductsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BindArticleProductsArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a BindArticleProductsArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticle.BindArticleProductsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticle.BindArticleProductsArgs} BindArticleProductsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BindArticleProductsArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticle.BindArticleProductsArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.articleId = reader.int64();
                        break;
                    }
                case 2: {
                        if (!(message.productIds && message.productIds.length))
                            message.productIds = [];
                        if ((tag & 7) === 2) {
                            var end2 = reader.uint32() + reader.pos;
                            while (reader.pos < end2)
                                message.productIds.push(reader.int64());
                        } else
                            message.productIds.push(reader.int64());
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
         * Decodes a BindArticleProductsArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticle.BindArticleProductsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticle.BindArticleProductsArgs} BindArticleProductsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BindArticleProductsArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BindArticleProductsArgs message.
         * @function verify
         * @memberof pbarticle.BindArticleProductsArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BindArticleProductsArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.articleId != null && message.hasOwnProperty("articleId"))
                if (!$util.isInteger(message.articleId) && !(message.articleId && $util.isInteger(message.articleId.low) && $util.isInteger(message.articleId.high)))
                    return "articleId: integer|Long expected";
            if (message.productIds != null && message.hasOwnProperty("productIds")) {
                if (!Array.isArray(message.productIds))
                    return "productIds: array expected";
                for (var i = 0; i < message.productIds.length; ++i)
                    if (!$util.isInteger(message.productIds[i]) && !(message.productIds[i] && $util.isInteger(message.productIds[i].low) && $util.isInteger(message.productIds[i].high)))
                        return "productIds: integer|Long[] expected";
            }
            return null;
        };

        /**
         * Creates a BindArticleProductsArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticle.BindArticleProductsArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticle.BindArticleProductsArgs} BindArticleProductsArgs
         */
        BindArticleProductsArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticle.BindArticleProductsArgs)
                return object;
            var message = new $root.pbarticle.BindArticleProductsArgs();
            if (object.articleId != null)
                if ($util.Long)
                    (message.articleId = $util.Long.fromValue(object.articleId)).unsigned = false;
                else if (typeof object.articleId === "string")
                    message.articleId = parseInt(object.articleId, 10);
                else if (typeof object.articleId === "number")
                    message.articleId = object.articleId;
                else if (typeof object.articleId === "object")
                    message.articleId = new $util.LongBits(object.articleId.low >>> 0, object.articleId.high >>> 0).toNumber();
            if (object.productIds) {
                if (!Array.isArray(object.productIds))
                    throw TypeError(".pbarticle.BindArticleProductsArgs.productIds: array expected");
                message.productIds = [];
                for (var i = 0; i < object.productIds.length; ++i)
                    if ($util.Long)
                        (message.productIds[i] = $util.Long.fromValue(object.productIds[i])).unsigned = false;
                    else if (typeof object.productIds[i] === "string")
                        message.productIds[i] = parseInt(object.productIds[i], 10);
                    else if (typeof object.productIds[i] === "number")
                        message.productIds[i] = object.productIds[i];
                    else if (typeof object.productIds[i] === "object")
                        message.productIds[i] = new $util.LongBits(object.productIds[i].low >>> 0, object.productIds[i].high >>> 0).toNumber();
            }
            return message;
        };

        /**
         * Creates a plain object from a BindArticleProductsArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticle.BindArticleProductsArgs
         * @static
         * @param {pbarticle.BindArticleProductsArgs} message BindArticleProductsArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        BindArticleProductsArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.productIds = [];
            if (options.defaults)
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.articleId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.articleId = options.longs === String ? "0" : 0;
            if (message.articleId != null && message.hasOwnProperty("articleId"))
                if (typeof message.articleId === "number")
                    object.articleId = options.longs === String ? String(message.articleId) : message.articleId;
                else
                    object.articleId = options.longs === String ? $util.Long.prototype.toString.call(message.articleId) : options.longs === Number ? new $util.LongBits(message.articleId.low >>> 0, message.articleId.high >>> 0).toNumber() : message.articleId;
            if (message.productIds && message.productIds.length) {
                object.productIds = [];
                for (var j = 0; j < message.productIds.length; ++j)
                    if (typeof message.productIds[j] === "number")
                        object.productIds[j] = options.longs === String ? String(message.productIds[j]) : message.productIds[j];
                    else
                        object.productIds[j] = options.longs === String ? $util.Long.prototype.toString.call(message.productIds[j]) : options.longs === Number ? new $util.LongBits(message.productIds[j].low >>> 0, message.productIds[j].high >>> 0).toNumber() : message.productIds[j];
            }
            return object;
        };

        /**
         * Converts this BindArticleProductsArgs to JSON.
         * @function toJSON
         * @memberof pbarticle.BindArticleProductsArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        BindArticleProductsArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for BindArticleProductsArgs
         * @function getTypeUrl
         * @memberof pbarticle.BindArticleProductsArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        BindArticleProductsArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticle.BindArticleProductsArgs";
        };

        return BindArticleProductsArgs;
    })();

    pbarticle.BindProductArticlesArgs = (function() {

        /**
         * Properties of a BindProductArticlesArgs.
         * @memberof pbarticle
         * @interface IBindProductArticlesArgs
         * @property {number|Long|null} [productId] BindProductArticlesArgs productId
         * @property {Array.<number|Long>|null} [articleIds] BindProductArticlesArgs articleIds
         */

        /**
         * Constructs a new BindProductArticlesArgs.
         * @memberof pbarticle
         * @classdesc Represents a BindProductArticlesArgs.
         * @implements IBindProductArticlesArgs
         * @constructor
         * @param {pbarticle.IBindProductArticlesArgs=} [properties] Properties to set
         */
        function BindProductArticlesArgs(properties) {
            this.articleIds = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * BindProductArticlesArgs productId.
         * @member {number|Long} productId
         * @memberof pbarticle.BindProductArticlesArgs
         * @instance
         */
        BindProductArticlesArgs.prototype.productId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * BindProductArticlesArgs articleIds.
         * @member {Array.<number|Long>} articleIds
         * @memberof pbarticle.BindProductArticlesArgs
         * @instance
         */
        BindProductArticlesArgs.prototype.articleIds = $util.emptyArray;

        /**
         * Creates a new BindProductArticlesArgs instance using the specified properties.
         * @function create
         * @memberof pbarticle.BindProductArticlesArgs
         * @static
         * @param {pbarticle.IBindProductArticlesArgs=} [properties] Properties to set
         * @returns {pbarticle.BindProductArticlesArgs} BindProductArticlesArgs instance
         */
        BindProductArticlesArgs.create = function create(properties) {
            return new BindProductArticlesArgs(properties);
        };

        /**
         * Encodes the specified BindProductArticlesArgs message. Does not implicitly {@link pbarticle.BindProductArticlesArgs.verify|verify} messages.
         * @function encode
         * @memberof pbarticle.BindProductArticlesArgs
         * @static
         * @param {pbarticle.IBindProductArticlesArgs} message BindProductArticlesArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BindProductArticlesArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.productId != null && Object.hasOwnProperty.call(message, "productId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.productId);
            if (message.articleIds != null && message.articleIds.length) {
                writer.uint32(/* id 2, wireType 2 =*/18).fork();
                for (var i = 0; i < message.articleIds.length; ++i)
                    writer.int64(message.articleIds[i]);
                writer.ldelim();
            }
            return writer;
        };

        /**
         * Encodes the specified BindProductArticlesArgs message, length delimited. Does not implicitly {@link pbarticle.BindProductArticlesArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticle.BindProductArticlesArgs
         * @static
         * @param {pbarticle.IBindProductArticlesArgs} message BindProductArticlesArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BindProductArticlesArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a BindProductArticlesArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticle.BindProductArticlesArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticle.BindProductArticlesArgs} BindProductArticlesArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BindProductArticlesArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticle.BindProductArticlesArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.productId = reader.int64();
                        break;
                    }
                case 2: {
                        if (!(message.articleIds && message.articleIds.length))
                            message.articleIds = [];
                        if ((tag & 7) === 2) {
                            var end2 = reader.uint32() + reader.pos;
                            while (reader.pos < end2)
                                message.articleIds.push(reader.int64());
                        } else
                            message.articleIds.push(reader.int64());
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
         * Decodes a BindProductArticlesArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticle.BindProductArticlesArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticle.BindProductArticlesArgs} BindProductArticlesArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BindProductArticlesArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BindProductArticlesArgs message.
         * @function verify
         * @memberof pbarticle.BindProductArticlesArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BindProductArticlesArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.productId != null && message.hasOwnProperty("productId"))
                if (!$util.isInteger(message.productId) && !(message.productId && $util.isInteger(message.productId.low) && $util.isInteger(message.productId.high)))
                    return "productId: integer|Long expected";
            if (message.articleIds != null && message.hasOwnProperty("articleIds")) {
                if (!Array.isArray(message.articleIds))
                    return "articleIds: array expected";
                for (var i = 0; i < message.articleIds.length; ++i)
                    if (!$util.isInteger(message.articleIds[i]) && !(message.articleIds[i] && $util.isInteger(message.articleIds[i].low) && $util.isInteger(message.articleIds[i].high)))
                        return "articleIds: integer|Long[] expected";
            }
            return null;
        };

        /**
         * Creates a BindProductArticlesArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticle.BindProductArticlesArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticle.BindProductArticlesArgs} BindProductArticlesArgs
         */
        BindProductArticlesArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticle.BindProductArticlesArgs)
                return object;
            var message = new $root.pbarticle.BindProductArticlesArgs();
            if (object.productId != null)
                if ($util.Long)
                    (message.productId = $util.Long.fromValue(object.productId)).unsigned = false;
                else if (typeof object.productId === "string")
                    message.productId = parseInt(object.productId, 10);
                else if (typeof object.productId === "number")
                    message.productId = object.productId;
                else if (typeof object.productId === "object")
                    message.productId = new $util.LongBits(object.productId.low >>> 0, object.productId.high >>> 0).toNumber();
            if (object.articleIds) {
                if (!Array.isArray(object.articleIds))
                    throw TypeError(".pbarticle.BindProductArticlesArgs.articleIds: array expected");
                message.articleIds = [];
                for (var i = 0; i < object.articleIds.length; ++i)
                    if ($util.Long)
                        (message.articleIds[i] = $util.Long.fromValue(object.articleIds[i])).unsigned = false;
                    else if (typeof object.articleIds[i] === "string")
                        message.articleIds[i] = parseInt(object.articleIds[i], 10);
                    else if (typeof object.articleIds[i] === "number")
                        message.articleIds[i] = object.articleIds[i];
                    else if (typeof object.articleIds[i] === "object")
                        message.articleIds[i] = new $util.LongBits(object.articleIds[i].low >>> 0, object.articleIds[i].high >>> 0).toNumber();
            }
            return message;
        };

        /**
         * Creates a plain object from a BindProductArticlesArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticle.BindProductArticlesArgs
         * @static
         * @param {pbarticle.BindProductArticlesArgs} message BindProductArticlesArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        BindProductArticlesArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.articleIds = [];
            if (options.defaults)
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.productId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.productId = options.longs === String ? "0" : 0;
            if (message.productId != null && message.hasOwnProperty("productId"))
                if (typeof message.productId === "number")
                    object.productId = options.longs === String ? String(message.productId) : message.productId;
                else
                    object.productId = options.longs === String ? $util.Long.prototype.toString.call(message.productId) : options.longs === Number ? new $util.LongBits(message.productId.low >>> 0, message.productId.high >>> 0).toNumber() : message.productId;
            if (message.articleIds && message.articleIds.length) {
                object.articleIds = [];
                for (var j = 0; j < message.articleIds.length; ++j)
                    if (typeof message.articleIds[j] === "number")
                        object.articleIds[j] = options.longs === String ? String(message.articleIds[j]) : message.articleIds[j];
                    else
                        object.articleIds[j] = options.longs === String ? $util.Long.prototype.toString.call(message.articleIds[j]) : options.longs === Number ? new $util.LongBits(message.articleIds[j].low >>> 0, message.articleIds[j].high >>> 0).toNumber() : message.articleIds[j];
            }
            return object;
        };

        /**
         * Converts this BindProductArticlesArgs to JSON.
         * @function toJSON
         * @memberof pbarticle.BindProductArticlesArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        BindProductArticlesArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for BindProductArticlesArgs
         * @function getTypeUrl
         * @memberof pbarticle.BindProductArticlesArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        BindProductArticlesArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticle.BindProductArticlesArgs";
        };

        return BindProductArticlesArgs;
    })();

    pbarticle.ListArticlesByProductArgs = (function() {

        /**
         * Properties of a ListArticlesByProductArgs.
         * @memberof pbarticle
         * @interface IListArticlesByProductArgs
         * @property {number|Long|null} [productId] ListArticlesByProductArgs productId
         */

        /**
         * Constructs a new ListArticlesByProductArgs.
         * @memberof pbarticle
         * @classdesc Represents a ListArticlesByProductArgs.
         * @implements IListArticlesByProductArgs
         * @constructor
         * @param {pbarticle.IListArticlesByProductArgs=} [properties] Properties to set
         */
        function ListArticlesByProductArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ListArticlesByProductArgs productId.
         * @member {number|Long} productId
         * @memberof pbarticle.ListArticlesByProductArgs
         * @instance
         */
        ListArticlesByProductArgs.prototype.productId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new ListArticlesByProductArgs instance using the specified properties.
         * @function create
         * @memberof pbarticle.ListArticlesByProductArgs
         * @static
         * @param {pbarticle.IListArticlesByProductArgs=} [properties] Properties to set
         * @returns {pbarticle.ListArticlesByProductArgs} ListArticlesByProductArgs instance
         */
        ListArticlesByProductArgs.create = function create(properties) {
            return new ListArticlesByProductArgs(properties);
        };

        /**
         * Encodes the specified ListArticlesByProductArgs message. Does not implicitly {@link pbarticle.ListArticlesByProductArgs.verify|verify} messages.
         * @function encode
         * @memberof pbarticle.ListArticlesByProductArgs
         * @static
         * @param {pbarticle.IListArticlesByProductArgs} message ListArticlesByProductArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ListArticlesByProductArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.productId != null && Object.hasOwnProperty.call(message, "productId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.productId);
            return writer;
        };

        /**
         * Encodes the specified ListArticlesByProductArgs message, length delimited. Does not implicitly {@link pbarticle.ListArticlesByProductArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticle.ListArticlesByProductArgs
         * @static
         * @param {pbarticle.IListArticlesByProductArgs} message ListArticlesByProductArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ListArticlesByProductArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ListArticlesByProductArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticle.ListArticlesByProductArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticle.ListArticlesByProductArgs} ListArticlesByProductArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ListArticlesByProductArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticle.ListArticlesByProductArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.productId = reader.int64();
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
         * Decodes a ListArticlesByProductArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticle.ListArticlesByProductArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticle.ListArticlesByProductArgs} ListArticlesByProductArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ListArticlesByProductArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ListArticlesByProductArgs message.
         * @function verify
         * @memberof pbarticle.ListArticlesByProductArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ListArticlesByProductArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.productId != null && message.hasOwnProperty("productId"))
                if (!$util.isInteger(message.productId) && !(message.productId && $util.isInteger(message.productId.low) && $util.isInteger(message.productId.high)))
                    return "productId: integer|Long expected";
            return null;
        };

        /**
         * Creates a ListArticlesByProductArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticle.ListArticlesByProductArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticle.ListArticlesByProductArgs} ListArticlesByProductArgs
         */
        ListArticlesByProductArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticle.ListArticlesByProductArgs)
                return object;
            var message = new $root.pbarticle.ListArticlesByProductArgs();
            if (object.productId != null)
                if ($util.Long)
                    (message.productId = $util.Long.fromValue(object.productId)).unsigned = false;
                else if (typeof object.productId === "string")
                    message.productId = parseInt(object.productId, 10);
                else if (typeof object.productId === "number")
                    message.productId = object.productId;
                else if (typeof object.productId === "object")
                    message.productId = new $util.LongBits(object.productId.low >>> 0, object.productId.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a ListArticlesByProductArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticle.ListArticlesByProductArgs
         * @static
         * @param {pbarticle.ListArticlesByProductArgs} message ListArticlesByProductArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ListArticlesByProductArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.productId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.productId = options.longs === String ? "0" : 0;
            if (message.productId != null && message.hasOwnProperty("productId"))
                if (typeof message.productId === "number")
                    object.productId = options.longs === String ? String(message.productId) : message.productId;
                else
                    object.productId = options.longs === String ? $util.Long.prototype.toString.call(message.productId) : options.longs === Number ? new $util.LongBits(message.productId.low >>> 0, message.productId.high >>> 0).toNumber() : message.productId;
            return object;
        };

        /**
         * Converts this ListArticlesByProductArgs to JSON.
         * @function toJSON
         * @memberof pbarticle.ListArticlesByProductArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ListArticlesByProductArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ListArticlesByProductArgs
         * @function getTypeUrl
         * @memberof pbarticle.ListArticlesByProductArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ListArticlesByProductArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticle.ListArticlesByProductArgs";
        };

        return ListArticlesByProductArgs;
    })();

    pbarticle.ListProductsByArticleArgs = (function() {

        /**
         * Properties of a ListProductsByArticleArgs.
         * @memberof pbarticle
         * @interface IListProductsByArticleArgs
         * @property {number|Long|null} [articleId] ListProductsByArticleArgs articleId
         */

        /**
         * Constructs a new ListProductsByArticleArgs.
         * @memberof pbarticle
         * @classdesc Represents a ListProductsByArticleArgs.
         * @implements IListProductsByArticleArgs
         * @constructor
         * @param {pbarticle.IListProductsByArticleArgs=} [properties] Properties to set
         */
        function ListProductsByArticleArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ListProductsByArticleArgs articleId.
         * @member {number|Long} articleId
         * @memberof pbarticle.ListProductsByArticleArgs
         * @instance
         */
        ListProductsByArticleArgs.prototype.articleId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new ListProductsByArticleArgs instance using the specified properties.
         * @function create
         * @memberof pbarticle.ListProductsByArticleArgs
         * @static
         * @param {pbarticle.IListProductsByArticleArgs=} [properties] Properties to set
         * @returns {pbarticle.ListProductsByArticleArgs} ListProductsByArticleArgs instance
         */
        ListProductsByArticleArgs.create = function create(properties) {
            return new ListProductsByArticleArgs(properties);
        };

        /**
         * Encodes the specified ListProductsByArticleArgs message. Does not implicitly {@link pbarticle.ListProductsByArticleArgs.verify|verify} messages.
         * @function encode
         * @memberof pbarticle.ListProductsByArticleArgs
         * @static
         * @param {pbarticle.IListProductsByArticleArgs} message ListProductsByArticleArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ListProductsByArticleArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.articleId != null && Object.hasOwnProperty.call(message, "articleId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.articleId);
            return writer;
        };

        /**
         * Encodes the specified ListProductsByArticleArgs message, length delimited. Does not implicitly {@link pbarticle.ListProductsByArticleArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticle.ListProductsByArticleArgs
         * @static
         * @param {pbarticle.IListProductsByArticleArgs} message ListProductsByArticleArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ListProductsByArticleArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ListProductsByArticleArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticle.ListProductsByArticleArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticle.ListProductsByArticleArgs} ListProductsByArticleArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ListProductsByArticleArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticle.ListProductsByArticleArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.articleId = reader.int64();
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
         * Decodes a ListProductsByArticleArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticle.ListProductsByArticleArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticle.ListProductsByArticleArgs} ListProductsByArticleArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ListProductsByArticleArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ListProductsByArticleArgs message.
         * @function verify
         * @memberof pbarticle.ListProductsByArticleArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ListProductsByArticleArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.articleId != null && message.hasOwnProperty("articleId"))
                if (!$util.isInteger(message.articleId) && !(message.articleId && $util.isInteger(message.articleId.low) && $util.isInteger(message.articleId.high)))
                    return "articleId: integer|Long expected";
            return null;
        };

        /**
         * Creates a ListProductsByArticleArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticle.ListProductsByArticleArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticle.ListProductsByArticleArgs} ListProductsByArticleArgs
         */
        ListProductsByArticleArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticle.ListProductsByArticleArgs)
                return object;
            var message = new $root.pbarticle.ListProductsByArticleArgs();
            if (object.articleId != null)
                if ($util.Long)
                    (message.articleId = $util.Long.fromValue(object.articleId)).unsigned = false;
                else if (typeof object.articleId === "string")
                    message.articleId = parseInt(object.articleId, 10);
                else if (typeof object.articleId === "number")
                    message.articleId = object.articleId;
                else if (typeof object.articleId === "object")
                    message.articleId = new $util.LongBits(object.articleId.low >>> 0, object.articleId.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a ListProductsByArticleArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticle.ListProductsByArticleArgs
         * @static
         * @param {pbarticle.ListProductsByArticleArgs} message ListProductsByArticleArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ListProductsByArticleArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.articleId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.articleId = options.longs === String ? "0" : 0;
            if (message.articleId != null && message.hasOwnProperty("articleId"))
                if (typeof message.articleId === "number")
                    object.articleId = options.longs === String ? String(message.articleId) : message.articleId;
                else
                    object.articleId = options.longs === String ? $util.Long.prototype.toString.call(message.articleId) : options.longs === Number ? new $util.LongBits(message.articleId.low >>> 0, message.articleId.high >>> 0).toNumber() : message.articleId;
            return object;
        };

        /**
         * Converts this ListProductsByArticleArgs to JSON.
         * @function toJSON
         * @memberof pbarticle.ListProductsByArticleArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ListProductsByArticleArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ListProductsByArticleArgs
         * @function getTypeUrl
         * @memberof pbarticle.ListProductsByArticleArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ListProductsByArticleArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticle.ListProductsByArticleArgs";
        };

        return ListProductsByArticleArgs;
    })();

    pbarticle.ArticleProductListReply = (function() {

        /**
         * Properties of an ArticleProductListReply.
         * @memberof pbarticle
         * @interface IArticleProductListReply
         * @property {pbcommon.EnumCode|null} [code] ArticleProductListReply code
         * @property {string|null} [msg] ArticleProductListReply msg
         * @property {Array.<pbarticle.IArticleProduct>|null} [items] ArticleProductListReply items
         */

        /**
         * Constructs a new ArticleProductListReply.
         * @memberof pbarticle
         * @classdesc Represents an ArticleProductListReply.
         * @implements IArticleProductListReply
         * @constructor
         * @param {pbarticle.IArticleProductListReply=} [properties] Properties to set
         */
        function ArticleProductListReply(properties) {
            this.items = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ArticleProductListReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbarticle.ArticleProductListReply
         * @instance
         */
        ArticleProductListReply.prototype.code = 0;

        /**
         * ArticleProductListReply msg.
         * @member {string} msg
         * @memberof pbarticle.ArticleProductListReply
         * @instance
         */
        ArticleProductListReply.prototype.msg = "";

        /**
         * ArticleProductListReply items.
         * @member {Array.<pbarticle.IArticleProduct>} items
         * @memberof pbarticle.ArticleProductListReply
         * @instance
         */
        ArticleProductListReply.prototype.items = $util.emptyArray;

        /**
         * Creates a new ArticleProductListReply instance using the specified properties.
         * @function create
         * @memberof pbarticle.ArticleProductListReply
         * @static
         * @param {pbarticle.IArticleProductListReply=} [properties] Properties to set
         * @returns {pbarticle.ArticleProductListReply} ArticleProductListReply instance
         */
        ArticleProductListReply.create = function create(properties) {
            return new ArticleProductListReply(properties);
        };

        /**
         * Encodes the specified ArticleProductListReply message. Does not implicitly {@link pbarticle.ArticleProductListReply.verify|verify} messages.
         * @function encode
         * @memberof pbarticle.ArticleProductListReply
         * @static
         * @param {pbarticle.IArticleProductListReply} message ArticleProductListReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ArticleProductListReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.items != null && message.items.length)
                for (var i = 0; i < message.items.length; ++i)
                    $root.pbarticle.ArticleProduct.encode(message.items[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ArticleProductListReply message, length delimited. Does not implicitly {@link pbarticle.ArticleProductListReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticle.ArticleProductListReply
         * @static
         * @param {pbarticle.IArticleProductListReply} message ArticleProductListReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ArticleProductListReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an ArticleProductListReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticle.ArticleProductListReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticle.ArticleProductListReply} ArticleProductListReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ArticleProductListReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticle.ArticleProductListReply();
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
                        if (!(message.items && message.items.length))
                            message.items = [];
                        message.items.push($root.pbarticle.ArticleProduct.decode(reader, reader.uint32()));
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
         * Decodes an ArticleProductListReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticle.ArticleProductListReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticle.ArticleProductListReply} ArticleProductListReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ArticleProductListReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an ArticleProductListReply message.
         * @function verify
         * @memberof pbarticle.ArticleProductListReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ArticleProductListReply.verify = function verify(message) {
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
            if (message.items != null && message.hasOwnProperty("items")) {
                if (!Array.isArray(message.items))
                    return "items: array expected";
                for (var i = 0; i < message.items.length; ++i) {
                    var error = $root.pbarticle.ArticleProduct.verify(message.items[i]);
                    if (error)
                        return "items." + error;
                }
            }
            return null;
        };

        /**
         * Creates an ArticleProductListReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticle.ArticleProductListReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticle.ArticleProductListReply} ArticleProductListReply
         */
        ArticleProductListReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticle.ArticleProductListReply)
                return object;
            var message = new $root.pbarticle.ArticleProductListReply();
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
            if (object.items) {
                if (!Array.isArray(object.items))
                    throw TypeError(".pbarticle.ArticleProductListReply.items: array expected");
                message.items = [];
                for (var i = 0; i < object.items.length; ++i) {
                    if (typeof object.items[i] !== "object")
                        throw TypeError(".pbarticle.ArticleProductListReply.items: object expected");
                    message.items[i] = $root.pbarticle.ArticleProduct.fromObject(object.items[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from an ArticleProductListReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticle.ArticleProductListReply
         * @static
         * @param {pbarticle.ArticleProductListReply} message ArticleProductListReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ArticleProductListReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.items = [];
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.items && message.items.length) {
                object.items = [];
                for (var j = 0; j < message.items.length; ++j)
                    object.items[j] = $root.pbarticle.ArticleProduct.toObject(message.items[j], options);
            }
            return object;
        };

        /**
         * Converts this ArticleProductListReply to JSON.
         * @function toJSON
         * @memberof pbarticle.ArticleProductListReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ArticleProductListReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ArticleProductListReply
         * @function getTypeUrl
         * @memberof pbarticle.ArticleProductListReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ArticleProductListReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticle.ArticleProductListReply";
        };

        return ArticleProductListReply;
    })();

    pbarticle.ArticleProductService = (function() {

        /**
         * Constructs a new ArticleProductService service.
         * @memberof pbarticle
         * @classdesc Represents an ArticleProductService
         * @extends $protobuf.rpc.Service
         * @constructor
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         */
        function ArticleProductService(rpcImpl, requestDelimited, responseDelimited) {
            $protobuf.rpc.Service.call(this, rpcImpl, requestDelimited, responseDelimited);
        }

        (ArticleProductService.prototype = Object.create($protobuf.rpc.Service.prototype)).constructor = ArticleProductService;

        /**
         * Creates new ArticleProductService service using the specified rpc implementation.
         * @function create
         * @memberof pbarticle.ArticleProductService
         * @static
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         * @returns {ArticleProductService} RPC service. Useful where requests and/or responses are streamed.
         */
        ArticleProductService.create = function create(rpcImpl, requestDelimited, responseDelimited) {
            return new this(rpcImpl, requestDelimited, responseDelimited);
        };

        /**
         * Callback as used by {@link pbarticle.ArticleProductService#bindArticleProducts}.
         * @memberof pbarticle.ArticleProductService
         * @typedef BindArticleProductsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls BindArticleProducts.
         * @function bindArticleProducts
         * @memberof pbarticle.ArticleProductService
         * @instance
         * @param {pbarticle.IBindArticleProductsArgs} request BindArticleProductsArgs message or plain object
         * @param {pbarticle.ArticleProductService.BindArticleProductsCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleProductService.prototype.bindArticleProducts = function bindArticleProducts(request, callback) {
            return this.rpcCall(bindArticleProducts, $root.pbarticle.BindArticleProductsArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "BindArticleProducts" });

        /**
         * Calls BindArticleProducts.
         * @function bindArticleProducts
         * @memberof pbarticle.ArticleProductService
         * @instance
         * @param {pbarticle.IBindArticleProductsArgs} request BindArticleProductsArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.ArticleProductService#bindProductArticles}.
         * @memberof pbarticle.ArticleProductService
         * @typedef BindProductArticlesCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls BindProductArticles.
         * @function bindProductArticles
         * @memberof pbarticle.ArticleProductService
         * @instance
         * @param {pbarticle.IBindProductArticlesArgs} request BindProductArticlesArgs message or plain object
         * @param {pbarticle.ArticleProductService.BindProductArticlesCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleProductService.prototype.bindProductArticles = function bindProductArticles(request, callback) {
            return this.rpcCall(bindProductArticles, $root.pbarticle.BindProductArticlesArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "BindProductArticles" });

        /**
         * Calls BindProductArticles.
         * @function bindProductArticles
         * @memberof pbarticle.ArticleProductService
         * @instance
         * @param {pbarticle.IBindProductArticlesArgs} request BindProductArticlesArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.ArticleProductService#listArticlesByProduct}.
         * @memberof pbarticle.ArticleProductService
         * @typedef ListArticlesByProductCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticle.ArticleProductListReply} [response] ArticleProductListReply
         */

        /**
         * Calls ListArticlesByProduct.
         * @function listArticlesByProduct
         * @memberof pbarticle.ArticleProductService
         * @instance
         * @param {pbarticle.IListArticlesByProductArgs} request ListArticlesByProductArgs message or plain object
         * @param {pbarticle.ArticleProductService.ListArticlesByProductCallback} callback Node-style callback called with the error, if any, and ArticleProductListReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleProductService.prototype.listArticlesByProduct = function listArticlesByProduct(request, callback) {
            return this.rpcCall(listArticlesByProduct, $root.pbarticle.ListArticlesByProductArgs, $root.pbarticle.ArticleProductListReply, request, callback);
        }, "name", { value: "ListArticlesByProduct" });

        /**
         * Calls ListArticlesByProduct.
         * @function listArticlesByProduct
         * @memberof pbarticle.ArticleProductService
         * @instance
         * @param {pbarticle.IListArticlesByProductArgs} request ListArticlesByProductArgs message or plain object
         * @returns {Promise<pbarticle.ArticleProductListReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticle.ArticleProductService#listProductsByArticle}.
         * @memberof pbarticle.ArticleProductService
         * @typedef ListProductsByArticleCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticle.ArticleProductListReply} [response] ArticleProductListReply
         */

        /**
         * Calls ListProductsByArticle.
         * @function listProductsByArticle
         * @memberof pbarticle.ArticleProductService
         * @instance
         * @param {pbarticle.IListProductsByArticleArgs} request ListProductsByArticleArgs message or plain object
         * @param {pbarticle.ArticleProductService.ListProductsByArticleCallback} callback Node-style callback called with the error, if any, and ArticleProductListReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleProductService.prototype.listProductsByArticle = function listProductsByArticle(request, callback) {
            return this.rpcCall(listProductsByArticle, $root.pbarticle.ListProductsByArticleArgs, $root.pbarticle.ArticleProductListReply, request, callback);
        }, "name", { value: "ListProductsByArticle" });

        /**
         * Calls ListProductsByArticle.
         * @function listProductsByArticle
         * @memberof pbarticle.ArticleProductService
         * @instance
         * @param {pbarticle.IListProductsByArticleArgs} request ListProductsByArticleArgs message or plain object
         * @returns {Promise<pbarticle.ArticleProductListReply>} Promise
         * @variation 2
         */

        return ArticleProductService;
    })();

    return pbarticle;
})();

$root.pbarticleTags = (function() {

    /**
     * Namespace pbarticleTags.
     * @exports pbarticleTags
     * @namespace
     */
    var pbarticleTags = {};

    pbarticleTags.ArticleTagsModel = (function() {

        /**
         * Properties of an ArticleTagsModel.
         * @memberof pbarticleTags
         * @interface IArticleTagsModel
         * @property {number|Long|null} [id] ArticleTagsModel id
         * @property {string|null} [createdAt] ArticleTagsModel createdAt
         * @property {string|null} [updatedAt] ArticleTagsModel updatedAt
         * @property {number|Long|null} [appId] ArticleTagsModel appId
         * @property {string|null} [name] ArticleTagsModel name
         * @property {string|null} [slug] ArticleTagsModel slug
         * @property {string|null} [description] ArticleTagsModel description
         * @property {number|Long|null} [useCount] ArticleTagsModel useCount
         */

        /**
         * Constructs a new ArticleTagsModel.
         * @memberof pbarticleTags
         * @classdesc Represents an ArticleTagsModel.
         * @implements IArticleTagsModel
         * @constructor
         * @param {pbarticleTags.IArticleTagsModel=} [properties] Properties to set
         */
        function ArticleTagsModel(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ArticleTagsModel id.
         * @member {number|Long} id
         * @memberof pbarticleTags.ArticleTagsModel
         * @instance
         */
        ArticleTagsModel.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleTagsModel createdAt.
         * @member {string} createdAt
         * @memberof pbarticleTags.ArticleTagsModel
         * @instance
         */
        ArticleTagsModel.prototype.createdAt = "";

        /**
         * ArticleTagsModel updatedAt.
         * @member {string} updatedAt
         * @memberof pbarticleTags.ArticleTagsModel
         * @instance
         */
        ArticleTagsModel.prototype.updatedAt = "";

        /**
         * ArticleTagsModel appId.
         * @member {number|Long} appId
         * @memberof pbarticleTags.ArticleTagsModel
         * @instance
         */
        ArticleTagsModel.prototype.appId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleTagsModel name.
         * @member {string} name
         * @memberof pbarticleTags.ArticleTagsModel
         * @instance
         */
        ArticleTagsModel.prototype.name = "";

        /**
         * ArticleTagsModel slug.
         * @member {string} slug
         * @memberof pbarticleTags.ArticleTagsModel
         * @instance
         */
        ArticleTagsModel.prototype.slug = "";

        /**
         * ArticleTagsModel description.
         * @member {string} description
         * @memberof pbarticleTags.ArticleTagsModel
         * @instance
         */
        ArticleTagsModel.prototype.description = "";

        /**
         * ArticleTagsModel useCount.
         * @member {number|Long} useCount
         * @memberof pbarticleTags.ArticleTagsModel
         * @instance
         */
        ArticleTagsModel.prototype.useCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new ArticleTagsModel instance using the specified properties.
         * @function create
         * @memberof pbarticleTags.ArticleTagsModel
         * @static
         * @param {pbarticleTags.IArticleTagsModel=} [properties] Properties to set
         * @returns {pbarticleTags.ArticleTagsModel} ArticleTagsModel instance
         */
        ArticleTagsModel.create = function create(properties) {
            return new ArticleTagsModel(properties);
        };

        /**
         * Encodes the specified ArticleTagsModel message. Does not implicitly {@link pbarticleTags.ArticleTagsModel.verify|verify} messages.
         * @function encode
         * @memberof pbarticleTags.ArticleTagsModel
         * @static
         * @param {pbarticleTags.IArticleTagsModel} message ArticleTagsModel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ArticleTagsModel.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.createdAt != null && Object.hasOwnProperty.call(message, "createdAt"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.createdAt);
            if (message.updatedAt != null && Object.hasOwnProperty.call(message, "updatedAt"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.updatedAt);
            if (message.appId != null && Object.hasOwnProperty.call(message, "appId"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.appId);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.name);
            if (message.slug != null && Object.hasOwnProperty.call(message, "slug"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.slug);
            if (message.description != null && Object.hasOwnProperty.call(message, "description"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.description);
            if (message.useCount != null && Object.hasOwnProperty.call(message, "useCount"))
                writer.uint32(/* id 8, wireType 0 =*/64).int64(message.useCount);
            return writer;
        };

        /**
         * Encodes the specified ArticleTagsModel message, length delimited. Does not implicitly {@link pbarticleTags.ArticleTagsModel.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticleTags.ArticleTagsModel
         * @static
         * @param {pbarticleTags.IArticleTagsModel} message ArticleTagsModel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ArticleTagsModel.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an ArticleTagsModel message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticleTags.ArticleTagsModel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticleTags.ArticleTagsModel} ArticleTagsModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ArticleTagsModel.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticleTags.ArticleTagsModel();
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
                case 4: {
                        message.appId = reader.int64();
                        break;
                    }
                case 5: {
                        message.name = reader.string();
                        break;
                    }
                case 6: {
                        message.slug = reader.string();
                        break;
                    }
                case 7: {
                        message.description = reader.string();
                        break;
                    }
                case 8: {
                        message.useCount = reader.int64();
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
         * Decodes an ArticleTagsModel message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticleTags.ArticleTagsModel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticleTags.ArticleTagsModel} ArticleTagsModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ArticleTagsModel.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an ArticleTagsModel message.
         * @function verify
         * @memberof pbarticleTags.ArticleTagsModel
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ArticleTagsModel.verify = function verify(message) {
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
            if (message.appId != null && message.hasOwnProperty("appId"))
                if (!$util.isInteger(message.appId) && !(message.appId && $util.isInteger(message.appId.low) && $util.isInteger(message.appId.high)))
                    return "appId: integer|Long expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.slug != null && message.hasOwnProperty("slug"))
                if (!$util.isString(message.slug))
                    return "slug: string expected";
            if (message.description != null && message.hasOwnProperty("description"))
                if (!$util.isString(message.description))
                    return "description: string expected";
            if (message.useCount != null && message.hasOwnProperty("useCount"))
                if (!$util.isInteger(message.useCount) && !(message.useCount && $util.isInteger(message.useCount.low) && $util.isInteger(message.useCount.high)))
                    return "useCount: integer|Long expected";
            return null;
        };

        /**
         * Creates an ArticleTagsModel message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticleTags.ArticleTagsModel
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticleTags.ArticleTagsModel} ArticleTagsModel
         */
        ArticleTagsModel.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticleTags.ArticleTagsModel)
                return object;
            var message = new $root.pbarticleTags.ArticleTagsModel();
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
            if (object.appId != null)
                if ($util.Long)
                    (message.appId = $util.Long.fromValue(object.appId)).unsigned = false;
                else if (typeof object.appId === "string")
                    message.appId = parseInt(object.appId, 10);
                else if (typeof object.appId === "number")
                    message.appId = object.appId;
                else if (typeof object.appId === "object")
                    message.appId = new $util.LongBits(object.appId.low >>> 0, object.appId.high >>> 0).toNumber();
            if (object.name != null)
                message.name = String(object.name);
            if (object.slug != null)
                message.slug = String(object.slug);
            if (object.description != null)
                message.description = String(object.description);
            if (object.useCount != null)
                if ($util.Long)
                    (message.useCount = $util.Long.fromValue(object.useCount)).unsigned = false;
                else if (typeof object.useCount === "string")
                    message.useCount = parseInt(object.useCount, 10);
                else if (typeof object.useCount === "number")
                    message.useCount = object.useCount;
                else if (typeof object.useCount === "object")
                    message.useCount = new $util.LongBits(object.useCount.low >>> 0, object.useCount.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from an ArticleTagsModel message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticleTags.ArticleTagsModel
         * @static
         * @param {pbarticleTags.ArticleTagsModel} message ArticleTagsModel
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ArticleTagsModel.toObject = function toObject(message, options) {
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
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.appId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.appId = options.longs === String ? "0" : 0;
                object.name = "";
                object.slug = "";
                object.description = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.useCount = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.useCount = options.longs === String ? "0" : 0;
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
            if (message.appId != null && message.hasOwnProperty("appId"))
                if (typeof message.appId === "number")
                    object.appId = options.longs === String ? String(message.appId) : message.appId;
                else
                    object.appId = options.longs === String ? $util.Long.prototype.toString.call(message.appId) : options.longs === Number ? new $util.LongBits(message.appId.low >>> 0, message.appId.high >>> 0).toNumber() : message.appId;
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.slug != null && message.hasOwnProperty("slug"))
                object.slug = message.slug;
            if (message.description != null && message.hasOwnProperty("description"))
                object.description = message.description;
            if (message.useCount != null && message.hasOwnProperty("useCount"))
                if (typeof message.useCount === "number")
                    object.useCount = options.longs === String ? String(message.useCount) : message.useCount;
                else
                    object.useCount = options.longs === String ? $util.Long.prototype.toString.call(message.useCount) : options.longs === Number ? new $util.LongBits(message.useCount.low >>> 0, message.useCount.high >>> 0).toNumber() : message.useCount;
            return object;
        };

        /**
         * Converts this ArticleTagsModel to JSON.
         * @function toJSON
         * @memberof pbarticleTags.ArticleTagsModel
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ArticleTagsModel.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ArticleTagsModel
         * @function getTypeUrl
         * @memberof pbarticleTags.ArticleTagsModel
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ArticleTagsModel.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticleTags.ArticleTagsModel";
        };

        return ArticleTagsModel;
    })();

    pbarticleTags.FindArticleTagsArgs = (function() {

        /**
         * Properties of a FindArticleTagsArgs.
         * @memberof pbarticleTags
         * @interface IFindArticleTagsArgs
         * @property {pbcommon.IPageInfo|null} [pageInfo] FindArticleTagsArgs pageInfo
         * @property {pbarticleTags.IArticleTagsModel|null} [query] FindArticleTagsArgs query
         */

        /**
         * Constructs a new FindArticleTagsArgs.
         * @memberof pbarticleTags
         * @classdesc Represents a FindArticleTagsArgs.
         * @implements IFindArticleTagsArgs
         * @constructor
         * @param {pbarticleTags.IFindArticleTagsArgs=} [properties] Properties to set
         */
        function FindArticleTagsArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindArticleTagsArgs pageInfo.
         * @member {pbcommon.IPageInfo|null|undefined} pageInfo
         * @memberof pbarticleTags.FindArticleTagsArgs
         * @instance
         */
        FindArticleTagsArgs.prototype.pageInfo = null;

        /**
         * FindArticleTagsArgs query.
         * @member {pbarticleTags.IArticleTagsModel|null|undefined} query
         * @memberof pbarticleTags.FindArticleTagsArgs
         * @instance
         */
        FindArticleTagsArgs.prototype.query = null;

        /**
         * Creates a new FindArticleTagsArgs instance using the specified properties.
         * @function create
         * @memberof pbarticleTags.FindArticleTagsArgs
         * @static
         * @param {pbarticleTags.IFindArticleTagsArgs=} [properties] Properties to set
         * @returns {pbarticleTags.FindArticleTagsArgs} FindArticleTagsArgs instance
         */
        FindArticleTagsArgs.create = function create(properties) {
            return new FindArticleTagsArgs(properties);
        };

        /**
         * Encodes the specified FindArticleTagsArgs message. Does not implicitly {@link pbarticleTags.FindArticleTagsArgs.verify|verify} messages.
         * @function encode
         * @memberof pbarticleTags.FindArticleTagsArgs
         * @static
         * @param {pbarticleTags.IFindArticleTagsArgs} message FindArticleTagsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindArticleTagsArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.pageInfo != null && Object.hasOwnProperty.call(message, "pageInfo"))
                $root.pbcommon.PageInfo.encode(message.pageInfo, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.query != null && Object.hasOwnProperty.call(message, "query"))
                $root.pbarticleTags.ArticleTagsModel.encode(message.query, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified FindArticleTagsArgs message, length delimited. Does not implicitly {@link pbarticleTags.FindArticleTagsArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticleTags.FindArticleTagsArgs
         * @static
         * @param {pbarticleTags.IFindArticleTagsArgs} message FindArticleTagsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindArticleTagsArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindArticleTagsArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticleTags.FindArticleTagsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticleTags.FindArticleTagsArgs} FindArticleTagsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindArticleTagsArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticleTags.FindArticleTagsArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.pageInfo = $root.pbcommon.PageInfo.decode(reader, reader.uint32());
                        break;
                    }
                case 2: {
                        message.query = $root.pbarticleTags.ArticleTagsModel.decode(reader, reader.uint32());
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
         * Decodes a FindArticleTagsArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticleTags.FindArticleTagsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticleTags.FindArticleTagsArgs} FindArticleTagsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindArticleTagsArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindArticleTagsArgs message.
         * @function verify
         * @memberof pbarticleTags.FindArticleTagsArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindArticleTagsArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.pageInfo != null && message.hasOwnProperty("pageInfo")) {
                var error = $root.pbcommon.PageInfo.verify(message.pageInfo);
                if (error)
                    return "pageInfo." + error;
            }
            if (message.query != null && message.hasOwnProperty("query")) {
                var error = $root.pbarticleTags.ArticleTagsModel.verify(message.query);
                if (error)
                    return "query." + error;
            }
            return null;
        };

        /**
         * Creates a FindArticleTagsArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticleTags.FindArticleTagsArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticleTags.FindArticleTagsArgs} FindArticleTagsArgs
         */
        FindArticleTagsArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticleTags.FindArticleTagsArgs)
                return object;
            var message = new $root.pbarticleTags.FindArticleTagsArgs();
            if (object.pageInfo != null) {
                if (typeof object.pageInfo !== "object")
                    throw TypeError(".pbarticleTags.FindArticleTagsArgs.pageInfo: object expected");
                message.pageInfo = $root.pbcommon.PageInfo.fromObject(object.pageInfo);
            }
            if (object.query != null) {
                if (typeof object.query !== "object")
                    throw TypeError(".pbarticleTags.FindArticleTagsArgs.query: object expected");
                message.query = $root.pbarticleTags.ArticleTagsModel.fromObject(object.query);
            }
            return message;
        };

        /**
         * Creates a plain object from a FindArticleTagsArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticleTags.FindArticleTagsArgs
         * @static
         * @param {pbarticleTags.FindArticleTagsArgs} message FindArticleTagsArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindArticleTagsArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.pageInfo = null;
                object.query = null;
            }
            if (message.pageInfo != null && message.hasOwnProperty("pageInfo"))
                object.pageInfo = $root.pbcommon.PageInfo.toObject(message.pageInfo, options);
            if (message.query != null && message.hasOwnProperty("query"))
                object.query = $root.pbarticleTags.ArticleTagsModel.toObject(message.query, options);
            return object;
        };

        /**
         * Converts this FindArticleTagsArgs to JSON.
         * @function toJSON
         * @memberof pbarticleTags.FindArticleTagsArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindArticleTagsArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindArticleTagsArgs
         * @function getTypeUrl
         * @memberof pbarticleTags.FindArticleTagsArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindArticleTagsArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticleTags.FindArticleTagsArgs";
        };

        return FindArticleTagsArgs;
    })();

    pbarticleTags.FindArticleTagsReply = (function() {

        /**
         * Properties of a FindArticleTagsReply.
         * @memberof pbarticleTags
         * @interface IFindArticleTagsReply
         * @property {pbcommon.EnumCode|null} [code] FindArticleTagsReply code
         * @property {string|null} [msg] FindArticleTagsReply msg
         * @property {pbarticleTags.IArticleTagsModel|null} [data] FindArticleTagsReply data
         * @property {Array.<pbarticleTags.IArticleTagsModel>|null} [list] FindArticleTagsReply list
         * @property {number|Long|null} [total] FindArticleTagsReply total
         */

        /**
         * Constructs a new FindArticleTagsReply.
         * @memberof pbarticleTags
         * @classdesc Represents a FindArticleTagsReply.
         * @implements IFindArticleTagsReply
         * @constructor
         * @param {pbarticleTags.IFindArticleTagsReply=} [properties] Properties to set
         */
        function FindArticleTagsReply(properties) {
            this.list = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindArticleTagsReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbarticleTags.FindArticleTagsReply
         * @instance
         */
        FindArticleTagsReply.prototype.code = 0;

        /**
         * FindArticleTagsReply msg.
         * @member {string} msg
         * @memberof pbarticleTags.FindArticleTagsReply
         * @instance
         */
        FindArticleTagsReply.prototype.msg = "";

        /**
         * FindArticleTagsReply data.
         * @member {pbarticleTags.IArticleTagsModel|null|undefined} data
         * @memberof pbarticleTags.FindArticleTagsReply
         * @instance
         */
        FindArticleTagsReply.prototype.data = null;

        /**
         * FindArticleTagsReply list.
         * @member {Array.<pbarticleTags.IArticleTagsModel>} list
         * @memberof pbarticleTags.FindArticleTagsReply
         * @instance
         */
        FindArticleTagsReply.prototype.list = $util.emptyArray;

        /**
         * FindArticleTagsReply total.
         * @member {number|Long} total
         * @memberof pbarticleTags.FindArticleTagsReply
         * @instance
         */
        FindArticleTagsReply.prototype.total = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new FindArticleTagsReply instance using the specified properties.
         * @function create
         * @memberof pbarticleTags.FindArticleTagsReply
         * @static
         * @param {pbarticleTags.IFindArticleTagsReply=} [properties] Properties to set
         * @returns {pbarticleTags.FindArticleTagsReply} FindArticleTagsReply instance
         */
        FindArticleTagsReply.create = function create(properties) {
            return new FindArticleTagsReply(properties);
        };

        /**
         * Encodes the specified FindArticleTagsReply message. Does not implicitly {@link pbarticleTags.FindArticleTagsReply.verify|verify} messages.
         * @function encode
         * @memberof pbarticleTags.FindArticleTagsReply
         * @static
         * @param {pbarticleTags.IFindArticleTagsReply} message FindArticleTagsReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindArticleTagsReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                $root.pbarticleTags.ArticleTagsModel.encode(message.data, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.list != null && message.list.length)
                for (var i = 0; i < message.list.length; ++i)
                    $root.pbarticleTags.ArticleTagsModel.encode(message.list[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.total != null && Object.hasOwnProperty.call(message, "total"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.total);
            return writer;
        };

        /**
         * Encodes the specified FindArticleTagsReply message, length delimited. Does not implicitly {@link pbarticleTags.FindArticleTagsReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticleTags.FindArticleTagsReply
         * @static
         * @param {pbarticleTags.IFindArticleTagsReply} message FindArticleTagsReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindArticleTagsReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindArticleTagsReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticleTags.FindArticleTagsReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticleTags.FindArticleTagsReply} FindArticleTagsReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindArticleTagsReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticleTags.FindArticleTagsReply();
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
                        message.data = $root.pbarticleTags.ArticleTagsModel.decode(reader, reader.uint32());
                        break;
                    }
                case 4: {
                        if (!(message.list && message.list.length))
                            message.list = [];
                        message.list.push($root.pbarticleTags.ArticleTagsModel.decode(reader, reader.uint32()));
                        break;
                    }
                case 5: {
                        message.total = reader.int64();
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
         * Decodes a FindArticleTagsReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticleTags.FindArticleTagsReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticleTags.FindArticleTagsReply} FindArticleTagsReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindArticleTagsReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindArticleTagsReply message.
         * @function verify
         * @memberof pbarticleTags.FindArticleTagsReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindArticleTagsReply.verify = function verify(message) {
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
                var error = $root.pbarticleTags.ArticleTagsModel.verify(message.data);
                if (error)
                    return "data." + error;
            }
            if (message.list != null && message.hasOwnProperty("list")) {
                if (!Array.isArray(message.list))
                    return "list: array expected";
                for (var i = 0; i < message.list.length; ++i) {
                    var error = $root.pbarticleTags.ArticleTagsModel.verify(message.list[i]);
                    if (error)
                        return "list." + error;
                }
            }
            if (message.total != null && message.hasOwnProperty("total"))
                if (!$util.isInteger(message.total) && !(message.total && $util.isInteger(message.total.low) && $util.isInteger(message.total.high)))
                    return "total: integer|Long expected";
            return null;
        };

        /**
         * Creates a FindArticleTagsReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticleTags.FindArticleTagsReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticleTags.FindArticleTagsReply} FindArticleTagsReply
         */
        FindArticleTagsReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticleTags.FindArticleTagsReply)
                return object;
            var message = new $root.pbarticleTags.FindArticleTagsReply();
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
                    throw TypeError(".pbarticleTags.FindArticleTagsReply.data: object expected");
                message.data = $root.pbarticleTags.ArticleTagsModel.fromObject(object.data);
            }
            if (object.list) {
                if (!Array.isArray(object.list))
                    throw TypeError(".pbarticleTags.FindArticleTagsReply.list: array expected");
                message.list = [];
                for (var i = 0; i < object.list.length; ++i) {
                    if (typeof object.list[i] !== "object")
                        throw TypeError(".pbarticleTags.FindArticleTagsReply.list: object expected");
                    message.list[i] = $root.pbarticleTags.ArticleTagsModel.fromObject(object.list[i]);
                }
            }
            if (object.total != null)
                if ($util.Long)
                    (message.total = $util.Long.fromValue(object.total)).unsigned = false;
                else if (typeof object.total === "string")
                    message.total = parseInt(object.total, 10);
                else if (typeof object.total === "number")
                    message.total = object.total;
                else if (typeof object.total === "object")
                    message.total = new $util.LongBits(object.total.low >>> 0, object.total.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a FindArticleTagsReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticleTags.FindArticleTagsReply
         * @static
         * @param {pbarticleTags.FindArticleTagsReply} message FindArticleTagsReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindArticleTagsReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.list = [];
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
                object.data = null;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.total = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.total = options.longs === String ? "0" : 0;
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.data != null && message.hasOwnProperty("data"))
                object.data = $root.pbarticleTags.ArticleTagsModel.toObject(message.data, options);
            if (message.list && message.list.length) {
                object.list = [];
                for (var j = 0; j < message.list.length; ++j)
                    object.list[j] = $root.pbarticleTags.ArticleTagsModel.toObject(message.list[j], options);
            }
            if (message.total != null && message.hasOwnProperty("total"))
                if (typeof message.total === "number")
                    object.total = options.longs === String ? String(message.total) : message.total;
                else
                    object.total = options.longs === String ? $util.Long.prototype.toString.call(message.total) : options.longs === Number ? new $util.LongBits(message.total.low >>> 0, message.total.high >>> 0).toNumber() : message.total;
            return object;
        };

        /**
         * Converts this FindArticleTagsReply to JSON.
         * @function toJSON
         * @memberof pbarticleTags.FindArticleTagsReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindArticleTagsReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindArticleTagsReply
         * @function getTypeUrl
         * @memberof pbarticleTags.FindArticleTagsReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindArticleTagsReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticleTags.FindArticleTagsReply";
        };

        return FindArticleTagsReply;
    })();

    pbarticleTags.ArticleTags = (function() {

        /**
         * Constructs a new ArticleTags service.
         * @memberof pbarticleTags
         * @classdesc Represents an ArticleTags
         * @extends $protobuf.rpc.Service
         * @constructor
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         */
        function ArticleTags(rpcImpl, requestDelimited, responseDelimited) {
            $protobuf.rpc.Service.call(this, rpcImpl, requestDelimited, responseDelimited);
        }

        (ArticleTags.prototype = Object.create($protobuf.rpc.Service.prototype)).constructor = ArticleTags;

        /**
         * Creates new ArticleTags service using the specified rpc implementation.
         * @function create
         * @memberof pbarticleTags.ArticleTags
         * @static
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         * @returns {ArticleTags} RPC service. Useful where requests and/or responses are streamed.
         */
        ArticleTags.create = function create(rpcImpl, requestDelimited, responseDelimited) {
            return new this(rpcImpl, requestDelimited, responseDelimited);
        };

        /**
         * Callback as used by {@link pbarticleTags.ArticleTags#createArticleTags}.
         * @memberof pbarticleTags.ArticleTags
         * @typedef CreateArticleTagsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls CreateArticleTags.
         * @function createArticleTags
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbarticleTags.IArticleTagsModel} request ArticleTagsModel message or plain object
         * @param {pbarticleTags.ArticleTags.CreateArticleTagsCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleTags.prototype.createArticleTags = function createArticleTags(request, callback) {
            return this.rpcCall(createArticleTags, $root.pbarticleTags.ArticleTagsModel, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "CreateArticleTags" });

        /**
         * Calls CreateArticleTags.
         * @function createArticleTags
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbarticleTags.IArticleTagsModel} request ArticleTagsModel message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticleTags.ArticleTags#updateArticleTags}.
         * @memberof pbarticleTags.ArticleTags
         * @typedef UpdateArticleTagsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls UpdateArticleTags.
         * @function updateArticleTags
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbarticleTags.IArticleTagsModel} request ArticleTagsModel message or plain object
         * @param {pbarticleTags.ArticleTags.UpdateArticleTagsCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleTags.prototype.updateArticleTags = function updateArticleTags(request, callback) {
            return this.rpcCall(updateArticleTags, $root.pbarticleTags.ArticleTagsModel, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "UpdateArticleTags" });

        /**
         * Calls UpdateArticleTags.
         * @function updateArticleTags
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbarticleTags.IArticleTagsModel} request ArticleTagsModel message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticleTags.ArticleTags#deleteArticleTags}.
         * @memberof pbarticleTags.ArticleTags
         * @typedef DeleteArticleTagsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls DeleteArticleTags.
         * @function deleteArticleTags
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbarticleTags.ArticleTags.DeleteArticleTagsCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleTags.prototype.deleteArticleTags = function deleteArticleTags(request, callback) {
            return this.rpcCall(deleteArticleTags, $root.pbcommon.IdArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "DeleteArticleTags" });

        /**
         * Calls DeleteArticleTags.
         * @function deleteArticleTags
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticleTags.ArticleTags#findArticleTagsById}.
         * @memberof pbarticleTags.ArticleTags
         * @typedef FindArticleTagsByIdCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticleTags.FindArticleTagsReply} [response] FindArticleTagsReply
         */

        /**
         * Calls FindArticleTagsById.
         * @function findArticleTagsById
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbarticleTags.ArticleTags.FindArticleTagsByIdCallback} callback Node-style callback called with the error, if any, and FindArticleTagsReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleTags.prototype.findArticleTagsById = function findArticleTagsById(request, callback) {
            return this.rpcCall(findArticleTagsById, $root.pbcommon.IdArgs, $root.pbarticleTags.FindArticleTagsReply, request, callback);
        }, "name", { value: "FindArticleTagsById" });

        /**
         * Calls FindArticleTagsById.
         * @function findArticleTagsById
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbarticleTags.FindArticleTagsReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticleTags.ArticleTags#findArticleTagsList}.
         * @memberof pbarticleTags.ArticleTags
         * @typedef FindArticleTagsListCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticleTags.FindArticleTagsReply} [response] FindArticleTagsReply
         */

        /**
         * Calls FindArticleTagsList.
         * @function findArticleTagsList
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbarticleTags.IFindArticleTagsArgs} request FindArticleTagsArgs message or plain object
         * @param {pbarticleTags.ArticleTags.FindArticleTagsListCallback} callback Node-style callback called with the error, if any, and FindArticleTagsReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleTags.prototype.findArticleTagsList = function findArticleTagsList(request, callback) {
            return this.rpcCall(findArticleTagsList, $root.pbarticleTags.FindArticleTagsArgs, $root.pbarticleTags.FindArticleTagsReply, request, callback);
        }, "name", { value: "FindArticleTagsList" });

        /**
         * Calls FindArticleTagsList.
         * @function findArticleTagsList
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbarticleTags.IFindArticleTagsArgs} request FindArticleTagsArgs message or plain object
         * @returns {Promise<pbarticleTags.FindArticleTagsReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticleTags.ArticleTags#findHotTags}.
         * @memberof pbarticleTags.ArticleTags
         * @typedef FindHotTagsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticleTags.FindArticleTagsReply} [response] FindArticleTagsReply
         */

        /**
         * Calls FindHotTags.
         * @function findHotTags
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbarticleTags.ArticleTags.FindHotTagsCallback} callback Node-style callback called with the error, if any, and FindArticleTagsReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleTags.prototype.findHotTags = function findHotTags(request, callback) {
            return this.rpcCall(findHotTags, $root.pbcommon.IdArgs, $root.pbarticleTags.FindArticleTagsReply, request, callback);
        }, "name", { value: "FindHotTags" });

        /**
         * Calls FindHotTags.
         * @function findHotTags
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbarticleTags.FindArticleTagsReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticleTags.ArticleTags#searchTags}.
         * @memberof pbarticleTags.ArticleTags
         * @typedef SearchTagsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticleTags.FindArticleTagsReply} [response] FindArticleTagsReply
         */

        /**
         * Calls SearchTags.
         * @function searchTags
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbarticleTags.ISearchTagsArgs} request SearchTagsArgs message or plain object
         * @param {pbarticleTags.ArticleTags.SearchTagsCallback} callback Node-style callback called with the error, if any, and FindArticleTagsReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleTags.prototype.searchTags = function searchTags(request, callback) {
            return this.rpcCall(searchTags, $root.pbarticleTags.SearchTagsArgs, $root.pbarticleTags.FindArticleTagsReply, request, callback);
        }, "name", { value: "SearchTags" });

        /**
         * Calls SearchTags.
         * @function searchTags
         * @memberof pbarticleTags.ArticleTags
         * @instance
         * @param {pbarticleTags.ISearchTagsArgs} request SearchTagsArgs message or plain object
         * @returns {Promise<pbarticleTags.FindArticleTagsReply>} Promise
         * @variation 2
         */

        return ArticleTags;
    })();

    pbarticleTags.SearchTagsArgs = (function() {

        /**
         * Properties of a SearchTagsArgs.
         * @memberof pbarticleTags
         * @interface ISearchTagsArgs
         * @property {number|Long|null} [appId] SearchTagsArgs appId
         * @property {string|null} [keyword] SearchTagsArgs keyword
         * @property {number|null} [limit] SearchTagsArgs limit
         */

        /**
         * Constructs a new SearchTagsArgs.
         * @memberof pbarticleTags
         * @classdesc Represents a SearchTagsArgs.
         * @implements ISearchTagsArgs
         * @constructor
         * @param {pbarticleTags.ISearchTagsArgs=} [properties] Properties to set
         */
        function SearchTagsArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SearchTagsArgs appId.
         * @member {number|Long} appId
         * @memberof pbarticleTags.SearchTagsArgs
         * @instance
         */
        SearchTagsArgs.prototype.appId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SearchTagsArgs keyword.
         * @member {string} keyword
         * @memberof pbarticleTags.SearchTagsArgs
         * @instance
         */
        SearchTagsArgs.prototype.keyword = "";

        /**
         * SearchTagsArgs limit.
         * @member {number} limit
         * @memberof pbarticleTags.SearchTagsArgs
         * @instance
         */
        SearchTagsArgs.prototype.limit = 0;

        /**
         * Creates a new SearchTagsArgs instance using the specified properties.
         * @function create
         * @memberof pbarticleTags.SearchTagsArgs
         * @static
         * @param {pbarticleTags.ISearchTagsArgs=} [properties] Properties to set
         * @returns {pbarticleTags.SearchTagsArgs} SearchTagsArgs instance
         */
        SearchTagsArgs.create = function create(properties) {
            return new SearchTagsArgs(properties);
        };

        /**
         * Encodes the specified SearchTagsArgs message. Does not implicitly {@link pbarticleTags.SearchTagsArgs.verify|verify} messages.
         * @function encode
         * @memberof pbarticleTags.SearchTagsArgs
         * @static
         * @param {pbarticleTags.ISearchTagsArgs} message SearchTagsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SearchTagsArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.appId != null && Object.hasOwnProperty.call(message, "appId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.appId);
            if (message.keyword != null && Object.hasOwnProperty.call(message, "keyword"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.keyword);
            if (message.limit != null && Object.hasOwnProperty.call(message, "limit"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.limit);
            return writer;
        };

        /**
         * Encodes the specified SearchTagsArgs message, length delimited. Does not implicitly {@link pbarticleTags.SearchTagsArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticleTags.SearchTagsArgs
         * @static
         * @param {pbarticleTags.ISearchTagsArgs} message SearchTagsArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SearchTagsArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SearchTagsArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticleTags.SearchTagsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticleTags.SearchTagsArgs} SearchTagsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SearchTagsArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticleTags.SearchTagsArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.appId = reader.int64();
                        break;
                    }
                case 2: {
                        message.keyword = reader.string();
                        break;
                    }
                case 3: {
                        message.limit = reader.int32();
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
         * Decodes a SearchTagsArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticleTags.SearchTagsArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticleTags.SearchTagsArgs} SearchTagsArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SearchTagsArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SearchTagsArgs message.
         * @function verify
         * @memberof pbarticleTags.SearchTagsArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SearchTagsArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.appId != null && message.hasOwnProperty("appId"))
                if (!$util.isInteger(message.appId) && !(message.appId && $util.isInteger(message.appId.low) && $util.isInteger(message.appId.high)))
                    return "appId: integer|Long expected";
            if (message.keyword != null && message.hasOwnProperty("keyword"))
                if (!$util.isString(message.keyword))
                    return "keyword: string expected";
            if (message.limit != null && message.hasOwnProperty("limit"))
                if (!$util.isInteger(message.limit))
                    return "limit: integer expected";
            return null;
        };

        /**
         * Creates a SearchTagsArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticleTags.SearchTagsArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticleTags.SearchTagsArgs} SearchTagsArgs
         */
        SearchTagsArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticleTags.SearchTagsArgs)
                return object;
            var message = new $root.pbarticleTags.SearchTagsArgs();
            if (object.appId != null)
                if ($util.Long)
                    (message.appId = $util.Long.fromValue(object.appId)).unsigned = false;
                else if (typeof object.appId === "string")
                    message.appId = parseInt(object.appId, 10);
                else if (typeof object.appId === "number")
                    message.appId = object.appId;
                else if (typeof object.appId === "object")
                    message.appId = new $util.LongBits(object.appId.low >>> 0, object.appId.high >>> 0).toNumber();
            if (object.keyword != null)
                message.keyword = String(object.keyword);
            if (object.limit != null)
                message.limit = object.limit | 0;
            return message;
        };

        /**
         * Creates a plain object from a SearchTagsArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticleTags.SearchTagsArgs
         * @static
         * @param {pbarticleTags.SearchTagsArgs} message SearchTagsArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SearchTagsArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.appId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.appId = options.longs === String ? "0" : 0;
                object.keyword = "";
                object.limit = 0;
            }
            if (message.appId != null && message.hasOwnProperty("appId"))
                if (typeof message.appId === "number")
                    object.appId = options.longs === String ? String(message.appId) : message.appId;
                else
                    object.appId = options.longs === String ? $util.Long.prototype.toString.call(message.appId) : options.longs === Number ? new $util.LongBits(message.appId.low >>> 0, message.appId.high >>> 0).toNumber() : message.appId;
            if (message.keyword != null && message.hasOwnProperty("keyword"))
                object.keyword = message.keyword;
            if (message.limit != null && message.hasOwnProperty("limit"))
                object.limit = message.limit;
            return object;
        };

        /**
         * Converts this SearchTagsArgs to JSON.
         * @function toJSON
         * @memberof pbarticleTags.SearchTagsArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SearchTagsArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for SearchTagsArgs
         * @function getTypeUrl
         * @memberof pbarticleTags.SearchTagsArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SearchTagsArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticleTags.SearchTagsArgs";
        };

        return SearchTagsArgs;
    })();

    return pbarticleTags;
})();

$root.pbarticleCategories = (function() {

    /**
     * Namespace pbarticleCategories.
     * @exports pbarticleCategories
     * @namespace
     */
    var pbarticleCategories = {};

    pbarticleCategories.ArticleCategoriesModel = (function() {

        /**
         * Properties of an ArticleCategoriesModel.
         * @memberof pbarticleCategories
         * @interface IArticleCategoriesModel
         * @property {number|Long|null} [id] ArticleCategoriesModel id
         * @property {string|null} [createdAt] ArticleCategoriesModel createdAt
         * @property {string|null} [updatedAt] ArticleCategoriesModel updatedAt
         * @property {number|Long|null} [appId] ArticleCategoriesModel appId
         * @property {string|null} [name] ArticleCategoriesModel name
         * @property {string|null} [slug] ArticleCategoriesModel slug
         * @property {string|null} [description] ArticleCategoriesModel description
         * @property {number|null} [sortOrder] ArticleCategoriesModel sortOrder
         * @property {string|null} [icon] ArticleCategoriesModel icon
         * @property {boolean|null} [isActive] ArticleCategoriesModel isActive
         */

        /**
         * Constructs a new ArticleCategoriesModel.
         * @memberof pbarticleCategories
         * @classdesc Represents an ArticleCategoriesModel.
         * @implements IArticleCategoriesModel
         * @constructor
         * @param {pbarticleCategories.IArticleCategoriesModel=} [properties] Properties to set
         */
        function ArticleCategoriesModel(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ArticleCategoriesModel id.
         * @member {number|Long} id
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @instance
         */
        ArticleCategoriesModel.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleCategoriesModel createdAt.
         * @member {string} createdAt
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @instance
         */
        ArticleCategoriesModel.prototype.createdAt = "";

        /**
         * ArticleCategoriesModel updatedAt.
         * @member {string} updatedAt
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @instance
         */
        ArticleCategoriesModel.prototype.updatedAt = "";

        /**
         * ArticleCategoriesModel appId.
         * @member {number|Long} appId
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @instance
         */
        ArticleCategoriesModel.prototype.appId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ArticleCategoriesModel name.
         * @member {string} name
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @instance
         */
        ArticleCategoriesModel.prototype.name = "";

        /**
         * ArticleCategoriesModel slug.
         * @member {string} slug
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @instance
         */
        ArticleCategoriesModel.prototype.slug = "";

        /**
         * ArticleCategoriesModel description.
         * @member {string} description
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @instance
         */
        ArticleCategoriesModel.prototype.description = "";

        /**
         * ArticleCategoriesModel sortOrder.
         * @member {number} sortOrder
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @instance
         */
        ArticleCategoriesModel.prototype.sortOrder = 0;

        /**
         * ArticleCategoriesModel icon.
         * @member {string} icon
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @instance
         */
        ArticleCategoriesModel.prototype.icon = "";

        /**
         * ArticleCategoriesModel isActive.
         * @member {boolean} isActive
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @instance
         */
        ArticleCategoriesModel.prototype.isActive = false;

        /**
         * Creates a new ArticleCategoriesModel instance using the specified properties.
         * @function create
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @static
         * @param {pbarticleCategories.IArticleCategoriesModel=} [properties] Properties to set
         * @returns {pbarticleCategories.ArticleCategoriesModel} ArticleCategoriesModel instance
         */
        ArticleCategoriesModel.create = function create(properties) {
            return new ArticleCategoriesModel(properties);
        };

        /**
         * Encodes the specified ArticleCategoriesModel message. Does not implicitly {@link pbarticleCategories.ArticleCategoriesModel.verify|verify} messages.
         * @function encode
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @static
         * @param {pbarticleCategories.IArticleCategoriesModel} message ArticleCategoriesModel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ArticleCategoriesModel.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.createdAt != null && Object.hasOwnProperty.call(message, "createdAt"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.createdAt);
            if (message.updatedAt != null && Object.hasOwnProperty.call(message, "updatedAt"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.updatedAt);
            if (message.appId != null && Object.hasOwnProperty.call(message, "appId"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.appId);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.name);
            if (message.slug != null && Object.hasOwnProperty.call(message, "slug"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.slug);
            if (message.description != null && Object.hasOwnProperty.call(message, "description"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.description);
            if (message.sortOrder != null && Object.hasOwnProperty.call(message, "sortOrder"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.sortOrder);
            if (message.icon != null && Object.hasOwnProperty.call(message, "icon"))
                writer.uint32(/* id 9, wireType 2 =*/74).string(message.icon);
            if (message.isActive != null && Object.hasOwnProperty.call(message, "isActive"))
                writer.uint32(/* id 10, wireType 0 =*/80).bool(message.isActive);
            return writer;
        };

        /**
         * Encodes the specified ArticleCategoriesModel message, length delimited. Does not implicitly {@link pbarticleCategories.ArticleCategoriesModel.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @static
         * @param {pbarticleCategories.IArticleCategoriesModel} message ArticleCategoriesModel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ArticleCategoriesModel.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an ArticleCategoriesModel message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticleCategories.ArticleCategoriesModel} ArticleCategoriesModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ArticleCategoriesModel.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticleCategories.ArticleCategoriesModel();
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
                case 4: {
                        message.appId = reader.int64();
                        break;
                    }
                case 5: {
                        message.name = reader.string();
                        break;
                    }
                case 6: {
                        message.slug = reader.string();
                        break;
                    }
                case 7: {
                        message.description = reader.string();
                        break;
                    }
                case 8: {
                        message.sortOrder = reader.int32();
                        break;
                    }
                case 9: {
                        message.icon = reader.string();
                        break;
                    }
                case 10: {
                        message.isActive = reader.bool();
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
         * Decodes an ArticleCategoriesModel message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticleCategories.ArticleCategoriesModel} ArticleCategoriesModel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ArticleCategoriesModel.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an ArticleCategoriesModel message.
         * @function verify
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ArticleCategoriesModel.verify = function verify(message) {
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
            if (message.appId != null && message.hasOwnProperty("appId"))
                if (!$util.isInteger(message.appId) && !(message.appId && $util.isInteger(message.appId.low) && $util.isInteger(message.appId.high)))
                    return "appId: integer|Long expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.slug != null && message.hasOwnProperty("slug"))
                if (!$util.isString(message.slug))
                    return "slug: string expected";
            if (message.description != null && message.hasOwnProperty("description"))
                if (!$util.isString(message.description))
                    return "description: string expected";
            if (message.sortOrder != null && message.hasOwnProperty("sortOrder"))
                if (!$util.isInteger(message.sortOrder))
                    return "sortOrder: integer expected";
            if (message.icon != null && message.hasOwnProperty("icon"))
                if (!$util.isString(message.icon))
                    return "icon: string expected";
            if (message.isActive != null && message.hasOwnProperty("isActive"))
                if (typeof message.isActive !== "boolean")
                    return "isActive: boolean expected";
            return null;
        };

        /**
         * Creates an ArticleCategoriesModel message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticleCategories.ArticleCategoriesModel} ArticleCategoriesModel
         */
        ArticleCategoriesModel.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticleCategories.ArticleCategoriesModel)
                return object;
            var message = new $root.pbarticleCategories.ArticleCategoriesModel();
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
            if (object.appId != null)
                if ($util.Long)
                    (message.appId = $util.Long.fromValue(object.appId)).unsigned = false;
                else if (typeof object.appId === "string")
                    message.appId = parseInt(object.appId, 10);
                else if (typeof object.appId === "number")
                    message.appId = object.appId;
                else if (typeof object.appId === "object")
                    message.appId = new $util.LongBits(object.appId.low >>> 0, object.appId.high >>> 0).toNumber();
            if (object.name != null)
                message.name = String(object.name);
            if (object.slug != null)
                message.slug = String(object.slug);
            if (object.description != null)
                message.description = String(object.description);
            if (object.sortOrder != null)
                message.sortOrder = object.sortOrder | 0;
            if (object.icon != null)
                message.icon = String(object.icon);
            if (object.isActive != null)
                message.isActive = Boolean(object.isActive);
            return message;
        };

        /**
         * Creates a plain object from an ArticleCategoriesModel message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @static
         * @param {pbarticleCategories.ArticleCategoriesModel} message ArticleCategoriesModel
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ArticleCategoriesModel.toObject = function toObject(message, options) {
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
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.appId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.appId = options.longs === String ? "0" : 0;
                object.name = "";
                object.slug = "";
                object.description = "";
                object.sortOrder = 0;
                object.icon = "";
                object.isActive = false;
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
            if (message.appId != null && message.hasOwnProperty("appId"))
                if (typeof message.appId === "number")
                    object.appId = options.longs === String ? String(message.appId) : message.appId;
                else
                    object.appId = options.longs === String ? $util.Long.prototype.toString.call(message.appId) : options.longs === Number ? new $util.LongBits(message.appId.low >>> 0, message.appId.high >>> 0).toNumber() : message.appId;
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.slug != null && message.hasOwnProperty("slug"))
                object.slug = message.slug;
            if (message.description != null && message.hasOwnProperty("description"))
                object.description = message.description;
            if (message.sortOrder != null && message.hasOwnProperty("sortOrder"))
                object.sortOrder = message.sortOrder;
            if (message.icon != null && message.hasOwnProperty("icon"))
                object.icon = message.icon;
            if (message.isActive != null && message.hasOwnProperty("isActive"))
                object.isActive = message.isActive;
            return object;
        };

        /**
         * Converts this ArticleCategoriesModel to JSON.
         * @function toJSON
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ArticleCategoriesModel.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ArticleCategoriesModel
         * @function getTypeUrl
         * @memberof pbarticleCategories.ArticleCategoriesModel
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ArticleCategoriesModel.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticleCategories.ArticleCategoriesModel";
        };

        return ArticleCategoriesModel;
    })();

    pbarticleCategories.FindArticleCategoriesArgs = (function() {

        /**
         * Properties of a FindArticleCategoriesArgs.
         * @memberof pbarticleCategories
         * @interface IFindArticleCategoriesArgs
         * @property {pbcommon.IPageInfo|null} [pageInfo] FindArticleCategoriesArgs pageInfo
         * @property {pbarticleCategories.IArticleCategoriesModel|null} [query] FindArticleCategoriesArgs query
         */

        /**
         * Constructs a new FindArticleCategoriesArgs.
         * @memberof pbarticleCategories
         * @classdesc Represents a FindArticleCategoriesArgs.
         * @implements IFindArticleCategoriesArgs
         * @constructor
         * @param {pbarticleCategories.IFindArticleCategoriesArgs=} [properties] Properties to set
         */
        function FindArticleCategoriesArgs(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindArticleCategoriesArgs pageInfo.
         * @member {pbcommon.IPageInfo|null|undefined} pageInfo
         * @memberof pbarticleCategories.FindArticleCategoriesArgs
         * @instance
         */
        FindArticleCategoriesArgs.prototype.pageInfo = null;

        /**
         * FindArticleCategoriesArgs query.
         * @member {pbarticleCategories.IArticleCategoriesModel|null|undefined} query
         * @memberof pbarticleCategories.FindArticleCategoriesArgs
         * @instance
         */
        FindArticleCategoriesArgs.prototype.query = null;

        /**
         * Creates a new FindArticleCategoriesArgs instance using the specified properties.
         * @function create
         * @memberof pbarticleCategories.FindArticleCategoriesArgs
         * @static
         * @param {pbarticleCategories.IFindArticleCategoriesArgs=} [properties] Properties to set
         * @returns {pbarticleCategories.FindArticleCategoriesArgs} FindArticleCategoriesArgs instance
         */
        FindArticleCategoriesArgs.create = function create(properties) {
            return new FindArticleCategoriesArgs(properties);
        };

        /**
         * Encodes the specified FindArticleCategoriesArgs message. Does not implicitly {@link pbarticleCategories.FindArticleCategoriesArgs.verify|verify} messages.
         * @function encode
         * @memberof pbarticleCategories.FindArticleCategoriesArgs
         * @static
         * @param {pbarticleCategories.IFindArticleCategoriesArgs} message FindArticleCategoriesArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindArticleCategoriesArgs.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.pageInfo != null && Object.hasOwnProperty.call(message, "pageInfo"))
                $root.pbcommon.PageInfo.encode(message.pageInfo, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.query != null && Object.hasOwnProperty.call(message, "query"))
                $root.pbarticleCategories.ArticleCategoriesModel.encode(message.query, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified FindArticleCategoriesArgs message, length delimited. Does not implicitly {@link pbarticleCategories.FindArticleCategoriesArgs.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticleCategories.FindArticleCategoriesArgs
         * @static
         * @param {pbarticleCategories.IFindArticleCategoriesArgs} message FindArticleCategoriesArgs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindArticleCategoriesArgs.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindArticleCategoriesArgs message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticleCategories.FindArticleCategoriesArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticleCategories.FindArticleCategoriesArgs} FindArticleCategoriesArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindArticleCategoriesArgs.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticleCategories.FindArticleCategoriesArgs();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.pageInfo = $root.pbcommon.PageInfo.decode(reader, reader.uint32());
                        break;
                    }
                case 2: {
                        message.query = $root.pbarticleCategories.ArticleCategoriesModel.decode(reader, reader.uint32());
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
         * Decodes a FindArticleCategoriesArgs message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticleCategories.FindArticleCategoriesArgs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticleCategories.FindArticleCategoriesArgs} FindArticleCategoriesArgs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindArticleCategoriesArgs.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindArticleCategoriesArgs message.
         * @function verify
         * @memberof pbarticleCategories.FindArticleCategoriesArgs
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindArticleCategoriesArgs.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.pageInfo != null && message.hasOwnProperty("pageInfo")) {
                var error = $root.pbcommon.PageInfo.verify(message.pageInfo);
                if (error)
                    return "pageInfo." + error;
            }
            if (message.query != null && message.hasOwnProperty("query")) {
                var error = $root.pbarticleCategories.ArticleCategoriesModel.verify(message.query);
                if (error)
                    return "query." + error;
            }
            return null;
        };

        /**
         * Creates a FindArticleCategoriesArgs message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticleCategories.FindArticleCategoriesArgs
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticleCategories.FindArticleCategoriesArgs} FindArticleCategoriesArgs
         */
        FindArticleCategoriesArgs.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticleCategories.FindArticleCategoriesArgs)
                return object;
            var message = new $root.pbarticleCategories.FindArticleCategoriesArgs();
            if (object.pageInfo != null) {
                if (typeof object.pageInfo !== "object")
                    throw TypeError(".pbarticleCategories.FindArticleCategoriesArgs.pageInfo: object expected");
                message.pageInfo = $root.pbcommon.PageInfo.fromObject(object.pageInfo);
            }
            if (object.query != null) {
                if (typeof object.query !== "object")
                    throw TypeError(".pbarticleCategories.FindArticleCategoriesArgs.query: object expected");
                message.query = $root.pbarticleCategories.ArticleCategoriesModel.fromObject(object.query);
            }
            return message;
        };

        /**
         * Creates a plain object from a FindArticleCategoriesArgs message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticleCategories.FindArticleCategoriesArgs
         * @static
         * @param {pbarticleCategories.FindArticleCategoriesArgs} message FindArticleCategoriesArgs
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindArticleCategoriesArgs.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.pageInfo = null;
                object.query = null;
            }
            if (message.pageInfo != null && message.hasOwnProperty("pageInfo"))
                object.pageInfo = $root.pbcommon.PageInfo.toObject(message.pageInfo, options);
            if (message.query != null && message.hasOwnProperty("query"))
                object.query = $root.pbarticleCategories.ArticleCategoriesModel.toObject(message.query, options);
            return object;
        };

        /**
         * Converts this FindArticleCategoriesArgs to JSON.
         * @function toJSON
         * @memberof pbarticleCategories.FindArticleCategoriesArgs
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindArticleCategoriesArgs.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindArticleCategoriesArgs
         * @function getTypeUrl
         * @memberof pbarticleCategories.FindArticleCategoriesArgs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindArticleCategoriesArgs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticleCategories.FindArticleCategoriesArgs";
        };

        return FindArticleCategoriesArgs;
    })();

    pbarticleCategories.FindArticleCategoriesReply = (function() {

        /**
         * Properties of a FindArticleCategoriesReply.
         * @memberof pbarticleCategories
         * @interface IFindArticleCategoriesReply
         * @property {pbcommon.EnumCode|null} [code] FindArticleCategoriesReply code
         * @property {string|null} [msg] FindArticleCategoriesReply msg
         * @property {pbarticleCategories.IArticleCategoriesModel|null} [data] FindArticleCategoriesReply data
         * @property {Array.<pbarticleCategories.IArticleCategoriesModel>|null} [list] FindArticleCategoriesReply list
         * @property {number|Long|null} [total] FindArticleCategoriesReply total
         */

        /**
         * Constructs a new FindArticleCategoriesReply.
         * @memberof pbarticleCategories
         * @classdesc Represents a FindArticleCategoriesReply.
         * @implements IFindArticleCategoriesReply
         * @constructor
         * @param {pbarticleCategories.IFindArticleCategoriesReply=} [properties] Properties to set
         */
        function FindArticleCategoriesReply(properties) {
            this.list = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FindArticleCategoriesReply code.
         * @member {pbcommon.EnumCode} code
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @instance
         */
        FindArticleCategoriesReply.prototype.code = 0;

        /**
         * FindArticleCategoriesReply msg.
         * @member {string} msg
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @instance
         */
        FindArticleCategoriesReply.prototype.msg = "";

        /**
         * FindArticleCategoriesReply data.
         * @member {pbarticleCategories.IArticleCategoriesModel|null|undefined} data
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @instance
         */
        FindArticleCategoriesReply.prototype.data = null;

        /**
         * FindArticleCategoriesReply list.
         * @member {Array.<pbarticleCategories.IArticleCategoriesModel>} list
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @instance
         */
        FindArticleCategoriesReply.prototype.list = $util.emptyArray;

        /**
         * FindArticleCategoriesReply total.
         * @member {number|Long} total
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @instance
         */
        FindArticleCategoriesReply.prototype.total = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new FindArticleCategoriesReply instance using the specified properties.
         * @function create
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @static
         * @param {pbarticleCategories.IFindArticleCategoriesReply=} [properties] Properties to set
         * @returns {pbarticleCategories.FindArticleCategoriesReply} FindArticleCategoriesReply instance
         */
        FindArticleCategoriesReply.create = function create(properties) {
            return new FindArticleCategoriesReply(properties);
        };

        /**
         * Encodes the specified FindArticleCategoriesReply message. Does not implicitly {@link pbarticleCategories.FindArticleCategoriesReply.verify|verify} messages.
         * @function encode
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @static
         * @param {pbarticleCategories.IFindArticleCategoriesReply} message FindArticleCategoriesReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindArticleCategoriesReply.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                $root.pbarticleCategories.ArticleCategoriesModel.encode(message.data, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.list != null && message.list.length)
                for (var i = 0; i < message.list.length; ++i)
                    $root.pbarticleCategories.ArticleCategoriesModel.encode(message.list[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.total != null && Object.hasOwnProperty.call(message, "total"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.total);
            return writer;
        };

        /**
         * Encodes the specified FindArticleCategoriesReply message, length delimited. Does not implicitly {@link pbarticleCategories.FindArticleCategoriesReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @static
         * @param {pbarticleCategories.IFindArticleCategoriesReply} message FindArticleCategoriesReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FindArticleCategoriesReply.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FindArticleCategoriesReply message from the specified reader or buffer.
         * @function decode
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {pbarticleCategories.FindArticleCategoriesReply} FindArticleCategoriesReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindArticleCategoriesReply.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.pbarticleCategories.FindArticleCategoriesReply();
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
                        message.data = $root.pbarticleCategories.ArticleCategoriesModel.decode(reader, reader.uint32());
                        break;
                    }
                case 4: {
                        if (!(message.list && message.list.length))
                            message.list = [];
                        message.list.push($root.pbarticleCategories.ArticleCategoriesModel.decode(reader, reader.uint32()));
                        break;
                    }
                case 5: {
                        message.total = reader.int64();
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
         * Decodes a FindArticleCategoriesReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {pbarticleCategories.FindArticleCategoriesReply} FindArticleCategoriesReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FindArticleCategoriesReply.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FindArticleCategoriesReply message.
         * @function verify
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FindArticleCategoriesReply.verify = function verify(message) {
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
                var error = $root.pbarticleCategories.ArticleCategoriesModel.verify(message.data);
                if (error)
                    return "data." + error;
            }
            if (message.list != null && message.hasOwnProperty("list")) {
                if (!Array.isArray(message.list))
                    return "list: array expected";
                for (var i = 0; i < message.list.length; ++i) {
                    var error = $root.pbarticleCategories.ArticleCategoriesModel.verify(message.list[i]);
                    if (error)
                        return "list." + error;
                }
            }
            if (message.total != null && message.hasOwnProperty("total"))
                if (!$util.isInteger(message.total) && !(message.total && $util.isInteger(message.total.low) && $util.isInteger(message.total.high)))
                    return "total: integer|Long expected";
            return null;
        };

        /**
         * Creates a FindArticleCategoriesReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {pbarticleCategories.FindArticleCategoriesReply} FindArticleCategoriesReply
         */
        FindArticleCategoriesReply.fromObject = function fromObject(object) {
            if (object instanceof $root.pbarticleCategories.FindArticleCategoriesReply)
                return object;
            var message = new $root.pbarticleCategories.FindArticleCategoriesReply();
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
                    throw TypeError(".pbarticleCategories.FindArticleCategoriesReply.data: object expected");
                message.data = $root.pbarticleCategories.ArticleCategoriesModel.fromObject(object.data);
            }
            if (object.list) {
                if (!Array.isArray(object.list))
                    throw TypeError(".pbarticleCategories.FindArticleCategoriesReply.list: array expected");
                message.list = [];
                for (var i = 0; i < object.list.length; ++i) {
                    if (typeof object.list[i] !== "object")
                        throw TypeError(".pbarticleCategories.FindArticleCategoriesReply.list: object expected");
                    message.list[i] = $root.pbarticleCategories.ArticleCategoriesModel.fromObject(object.list[i]);
                }
            }
            if (object.total != null)
                if ($util.Long)
                    (message.total = $util.Long.fromValue(object.total)).unsigned = false;
                else if (typeof object.total === "string")
                    message.total = parseInt(object.total, 10);
                else if (typeof object.total === "number")
                    message.total = object.total;
                else if (typeof object.total === "object")
                    message.total = new $util.LongBits(object.total.low >>> 0, object.total.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a FindArticleCategoriesReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @static
         * @param {pbarticleCategories.FindArticleCategoriesReply} message FindArticleCategoriesReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FindArticleCategoriesReply.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.list = [];
            if (options.defaults) {
                object.code = options.enums === String ? "None" : 0;
                object.msg = "";
                object.data = null;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.total = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.total = options.longs === String ? "0" : 0;
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = options.enums === String ? $root.pbcommon.EnumCode[message.code] === undefined ? message.code : $root.pbcommon.EnumCode[message.code] : message.code;
            if (message.msg != null && message.hasOwnProperty("msg"))
                object.msg = message.msg;
            if (message.data != null && message.hasOwnProperty("data"))
                object.data = $root.pbarticleCategories.ArticleCategoriesModel.toObject(message.data, options);
            if (message.list && message.list.length) {
                object.list = [];
                for (var j = 0; j < message.list.length; ++j)
                    object.list[j] = $root.pbarticleCategories.ArticleCategoriesModel.toObject(message.list[j], options);
            }
            if (message.total != null && message.hasOwnProperty("total"))
                if (typeof message.total === "number")
                    object.total = options.longs === String ? String(message.total) : message.total;
                else
                    object.total = options.longs === String ? $util.Long.prototype.toString.call(message.total) : options.longs === Number ? new $util.LongBits(message.total.low >>> 0, message.total.high >>> 0).toNumber() : message.total;
            return object;
        };

        /**
         * Converts this FindArticleCategoriesReply to JSON.
         * @function toJSON
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FindArticleCategoriesReply.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FindArticleCategoriesReply
         * @function getTypeUrl
         * @memberof pbarticleCategories.FindArticleCategoriesReply
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FindArticleCategoriesReply.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/pbarticleCategories.FindArticleCategoriesReply";
        };

        return FindArticleCategoriesReply;
    })();

    pbarticleCategories.ArticleCategories = (function() {

        /**
         * Constructs a new ArticleCategories service.
         * @memberof pbarticleCategories
         * @classdesc Represents an ArticleCategories
         * @extends $protobuf.rpc.Service
         * @constructor
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         */
        function ArticleCategories(rpcImpl, requestDelimited, responseDelimited) {
            $protobuf.rpc.Service.call(this, rpcImpl, requestDelimited, responseDelimited);
        }

        (ArticleCategories.prototype = Object.create($protobuf.rpc.Service.prototype)).constructor = ArticleCategories;

        /**
         * Creates new ArticleCategories service using the specified rpc implementation.
         * @function create
         * @memberof pbarticleCategories.ArticleCategories
         * @static
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         * @returns {ArticleCategories} RPC service. Useful where requests and/or responses are streamed.
         */
        ArticleCategories.create = function create(rpcImpl, requestDelimited, responseDelimited) {
            return new this(rpcImpl, requestDelimited, responseDelimited);
        };

        /**
         * Callback as used by {@link pbarticleCategories.ArticleCategories#createArticleCategories}.
         * @memberof pbarticleCategories.ArticleCategories
         * @typedef CreateArticleCategoriesCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls CreateArticleCategories.
         * @function createArticleCategories
         * @memberof pbarticleCategories.ArticleCategories
         * @instance
         * @param {pbarticleCategories.IArticleCategoriesModel} request ArticleCategoriesModel message or plain object
         * @param {pbarticleCategories.ArticleCategories.CreateArticleCategoriesCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleCategories.prototype.createArticleCategories = function createArticleCategories(request, callback) {
            return this.rpcCall(createArticleCategories, $root.pbarticleCategories.ArticleCategoriesModel, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "CreateArticleCategories" });

        /**
         * Calls CreateArticleCategories.
         * @function createArticleCategories
         * @memberof pbarticleCategories.ArticleCategories
         * @instance
         * @param {pbarticleCategories.IArticleCategoriesModel} request ArticleCategoriesModel message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticleCategories.ArticleCategories#updateArticleCategories}.
         * @memberof pbarticleCategories.ArticleCategories
         * @typedef UpdateArticleCategoriesCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls UpdateArticleCategories.
         * @function updateArticleCategories
         * @memberof pbarticleCategories.ArticleCategories
         * @instance
         * @param {pbarticleCategories.IArticleCategoriesModel} request ArticleCategoriesModel message or plain object
         * @param {pbarticleCategories.ArticleCategories.UpdateArticleCategoriesCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleCategories.prototype.updateArticleCategories = function updateArticleCategories(request, callback) {
            return this.rpcCall(updateArticleCategories, $root.pbarticleCategories.ArticleCategoriesModel, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "UpdateArticleCategories" });

        /**
         * Calls UpdateArticleCategories.
         * @function updateArticleCategories
         * @memberof pbarticleCategories.ArticleCategories
         * @instance
         * @param {pbarticleCategories.IArticleCategoriesModel} request ArticleCategoriesModel message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticleCategories.ArticleCategories#deleteArticleCategories}.
         * @memberof pbarticleCategories.ArticleCategories
         * @typedef DeleteArticleCategoriesCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbcommon.CommonResult} [response] CommonResult
         */

        /**
         * Calls DeleteArticleCategories.
         * @function deleteArticleCategories
         * @memberof pbarticleCategories.ArticleCategories
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbarticleCategories.ArticleCategories.DeleteArticleCategoriesCallback} callback Node-style callback called with the error, if any, and CommonResult
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleCategories.prototype.deleteArticleCategories = function deleteArticleCategories(request, callback) {
            return this.rpcCall(deleteArticleCategories, $root.pbcommon.IdArgs, $root.pbcommon.CommonResult, request, callback);
        }, "name", { value: "DeleteArticleCategories" });

        /**
         * Calls DeleteArticleCategories.
         * @function deleteArticleCategories
         * @memberof pbarticleCategories.ArticleCategories
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbcommon.CommonResult>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticleCategories.ArticleCategories#findArticleCategoriesById}.
         * @memberof pbarticleCategories.ArticleCategories
         * @typedef FindArticleCategoriesByIdCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticleCategories.FindArticleCategoriesReply} [response] FindArticleCategoriesReply
         */

        /**
         * Calls FindArticleCategoriesById.
         * @function findArticleCategoriesById
         * @memberof pbarticleCategories.ArticleCategories
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbarticleCategories.ArticleCategories.FindArticleCategoriesByIdCallback} callback Node-style callback called with the error, if any, and FindArticleCategoriesReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleCategories.prototype.findArticleCategoriesById = function findArticleCategoriesById(request, callback) {
            return this.rpcCall(findArticleCategoriesById, $root.pbcommon.IdArgs, $root.pbarticleCategories.FindArticleCategoriesReply, request, callback);
        }, "name", { value: "FindArticleCategoriesById" });

        /**
         * Calls FindArticleCategoriesById.
         * @function findArticleCategoriesById
         * @memberof pbarticleCategories.ArticleCategories
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbarticleCategories.FindArticleCategoriesReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticleCategories.ArticleCategories#findArticleCategoriesList}.
         * @memberof pbarticleCategories.ArticleCategories
         * @typedef FindArticleCategoriesListCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticleCategories.FindArticleCategoriesReply} [response] FindArticleCategoriesReply
         */

        /**
         * Calls FindArticleCategoriesList.
         * @function findArticleCategoriesList
         * @memberof pbarticleCategories.ArticleCategories
         * @instance
         * @param {pbarticleCategories.IFindArticleCategoriesArgs} request FindArticleCategoriesArgs message or plain object
         * @param {pbarticleCategories.ArticleCategories.FindArticleCategoriesListCallback} callback Node-style callback called with the error, if any, and FindArticleCategoriesReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleCategories.prototype.findArticleCategoriesList = function findArticleCategoriesList(request, callback) {
            return this.rpcCall(findArticleCategoriesList, $root.pbarticleCategories.FindArticleCategoriesArgs, $root.pbarticleCategories.FindArticleCategoriesReply, request, callback);
        }, "name", { value: "FindArticleCategoriesList" });

        /**
         * Calls FindArticleCategoriesList.
         * @function findArticleCategoriesList
         * @memberof pbarticleCategories.ArticleCategories
         * @instance
         * @param {pbarticleCategories.IFindArticleCategoriesArgs} request FindArticleCategoriesArgs message or plain object
         * @returns {Promise<pbarticleCategories.FindArticleCategoriesReply>} Promise
         * @variation 2
         */

        /**
         * Callback as used by {@link pbarticleCategories.ArticleCategories#findActiveCategories}.
         * @memberof pbarticleCategories.ArticleCategories
         * @typedef FindActiveCategoriesCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {pbarticleCategories.FindArticleCategoriesReply} [response] FindArticleCategoriesReply
         */

        /**
         * Calls FindActiveCategories.
         * @function findActiveCategories
         * @memberof pbarticleCategories.ArticleCategories
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @param {pbarticleCategories.ArticleCategories.FindActiveCategoriesCallback} callback Node-style callback called with the error, if any, and FindArticleCategoriesReply
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(ArticleCategories.prototype.findActiveCategories = function findActiveCategories(request, callback) {
            return this.rpcCall(findActiveCategories, $root.pbcommon.IdArgs, $root.pbarticleCategories.FindArticleCategoriesReply, request, callback);
        }, "name", { value: "FindActiveCategories" });

        /**
         * Calls FindActiveCategories.
         * @function findActiveCategories
         * @memberof pbarticleCategories.ArticleCategories
         * @instance
         * @param {pbcommon.IIdArgs} request IdArgs message or plain object
         * @returns {Promise<pbarticleCategories.FindArticleCategoriesReply>} Promise
         * @variation 2
         */

        return ArticleCategories;
    })();

    return pbarticleCategories;
})();

module.exports = $root;
