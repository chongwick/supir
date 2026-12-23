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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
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
v42 = nil
v40 = nil
v1 = "world"
v51 = (0 < 6)
puts(v51)
while __js_try(:<, (v40 = 0), (v42 = 10))
    v74 = nil
    v69 = 0
    v69 = (v69.to_s + v74.to_s)
    v72 = (1..v69)
    v81 = v72.each(&false)
    v42 += 1
    v52 = v42
    v39 = (v52 + v81 rescue __php_op(:+, v52, v81))
    v45 = __copy(v39)
    puts("a")
    begin
        break
        v42 = (v42 - 1 rescue __num(v42) - 1)
        v67 = v42
        v27 = (v67.to_s + 3.to_s)
        v76 = (v27 == 2)
        if v76
            next
            v63 = (0 > 3)
            if v63
                break
            end
            puts("none")
        end
        sw_28 = case v27
        when 0 then 0
        else 1
        end
        while true
            if sw_28 <= 0
                nxt_41 = true
                break
            end
            if sw_28 <= 1
                v19 = []
                v33 = __append((v19 ||= []), 0)
            end
            break
        end
        if nxt_41
            nxt_41 = false
            next
        end
    rescue StandardError, SystemStackError => v83
        v83 = __caught(v83)
    end
    v40 = (v40 + 1 rescue __num(v40) + 1)
end
