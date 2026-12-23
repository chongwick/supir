class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __append(object, value)
    if Hash === object
        object[(object.keys.grep(Integer).max || -1) + 1] = value
    elsif object.respond_to?(:<<)
        object << value
    end
    value
rescue *SEQ_TOLERATED
    value
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v1 = ("A" * 65536)
v2 = nil
v16 = 0
v33 = v16
v16 = (v16 + 1 rescue __num(v16) + 1)
v19 = (v33 < 9 rescue __php_op(:<, v33, 9))
puts(v19)
puts(v1)
v14 = nil
v2 = ->(v4 = nil, *) do
    while true
        v31 = nil
        break unless __js_true(v31)
        v23 = (v16 % v14 rescue __php_op(:%, v16, v14))
        v23 = (v23 + 1 rescue __num(v23) + 1)
        v20 = v23
        begin
            sw_24 = 0
            while true
                break
            end
            return
            if __js_true(v2)
                v9 = (v20.respond_to?(:call) ? v20.call(v4) : nil)
                v15 = []
                v29 = __append((v15 ||= []), v14)
            end
        rescue StandardError, SystemStackError => v31
            v31 = __caught(v31)
            break
        end
        v33 = v16
        v16 = (v16 + 1 rescue __num(v16) + 1)
    end
    v1 = (v16.to_s + v4.to_s)
    return v14
end
