class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __clean(name)
    clean = name.to_s.scrub("_").tr("^A-Za-z0-9_", "_")
    clean.empty? || clean.match?(/\A[0-9]/) ? "_#{clean}" : clean
end
def __prop_set(object, name, value)
    if Hash === object || (Array === object && Integer === name)
        object[name] = value
    elsif object.respond_to?("#{name}=")
        object.public_send("#{name}=", value)
    elsif !object.frozen?
        object.instance_variable_set(:"@#{__clean(name)}", value)
    end
    value
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v1 = nil
v2 = {}
begin
    v102 = 0
    while true
        v102 = (v102 + 1 rescue __num(v102) + 1)
        v105 = (v102 > 1000 rescue __js_op(:>, v102, 1000))
        if v105
            break
        end
        begin
            v1 = 1
        rescue StandardError, SystemStackError => v9
            v9 = __caught(v9)
            break
        ensure
            v124 = RuntimeError
            v125 = :never
            v126 = { v124 => v125 }
            v12 = v126
            v86 = Object.new()
            v90 = "@i#{v2}"
            v91 = v86.instance_variable_set(v90, v2)
        end
    end
rescue StandardError, SystemStackError => v14
    v14 = __caught(v14)
end
v47 = 0
v16 = 0
while (v16 < 8000 rescue __js_op(:<, v16, 8000))
    v47 = (v47 + 1 rescue __num(v47) + 1)
    v50 = (v47 > 1000 rescue __js_op(:>, v47, 1000))
    if v50
        break
    end
    v21 = __prop_set(v2, "a", (-9223372036854775808))
    v43 = 500.times() do
        v34 = Object.new()
        v40 = 12.times() do |v37|
            v38 = "@i#{v37}"
            v39 = v34.instance_variable_set(v38, nil)
        end
        v31 = Ractor.new() do
            while Ractor.receive()
                begin
                    v26 = GC.compact()
                rescue NotImplementedError => v28
                end
            end
            v29 = :ok
            next v29
        end
        v42 = v31.send(v34, move: true)
    end
    v43 = (v43 + 1 rescue __num(v43) + 1)
end
