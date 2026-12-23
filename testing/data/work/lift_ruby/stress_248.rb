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
def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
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
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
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
v31 = nil
v1 = []
v2 = 0
v9 = (v2.to_s + 0.to_s)
puts(v9)
while true
    redo
    v28 = 0
    v35 = v28
    v28 = (v28 + 1 rescue __num(v28) + 1)
    v28 = (9 - v35 rescue __js_op(:-, 9, v35))
    v5 = (v28 < 9 rescue __php_op(:<, v28, 9))
    break unless v5
    v2 = (v2 - 1 rescue __num(v2) - 1)
    while __js_true((v31 = 10))
        v28 = (9 - v35 rescue __js_op(:-, 9, v35))
        v34 = v1
        redo
    end
    v2 = (v2 + 1 rescue __num(v2) + 1)
    v39 = ->(*) do
        v11 = nil
        v40 = __copy(1)
        v40 = (0 + v1 rescue __php_op(:+, 0, v1))
        return
        begin
            sw_10 = case 0
            when (v11 = 0) then 0
            else 1
            end
            while true
                if sw_10 <= 0
                    return
                    return
                end
                if sw_10 <= 1
                    v38 = __copy(v40)
                    v32 = (v38 < v31 rescue __js_op(:<, v38, v31))
                    v15 = __append((v32 ||= []), v40)
                end
                break
            end
        rescue StandardError, SystemStackError => v53
            v53 = __caught(v53)
        end
        return
        v38 = __copy(v40)
        v32 = (v38 < v31 rescue __js_op(:<, v38, v31))
        return v32
    end
    break
end
