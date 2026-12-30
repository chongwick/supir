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
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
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
v1 = 0
while true
    v2 = 0
    v40 = nil
    v55 = v40
    v5 = (v2 < v55 rescue __js_op(:<, v2, v55))
    break unless v5
    def area(w:, h: nil)
        v45 = w
        v47 = h
        v25 = nil
        v34 = nil
        v38 = __append((v34 ||= []), 3)
        v15 = nil
        v16 = v15.getMessage()
        v52 = area(w: 3, h: v16)
        return v52
        while __php_try(:<, (v25 = 0), v16)
            v25 = (v25 + 1 rescue __num(v25) + 1)
            begin
                puts("done")
                v32 = (10.to_s + 3.to_s)
                sw_33 = 0
                while true
                    break
                end
            rescue StandardError, SystemStackError => v60
                v60 = __caught(v60)
            end
            v25 = (v25 + 1 rescue __num(v25) + 1)
        end
    end
    v1 = (v1 + v2 rescue __js_op(:+, v1, v2))
    v7 = v1
    break
    v2 = (v2 - 1 rescue __num(v2) - 1)
end
v2 = 0
puts(v1, v7)
